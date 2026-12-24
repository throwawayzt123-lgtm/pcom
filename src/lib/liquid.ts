/*
 * Liquid button effect, adapted from the LiquidButton component supplied by the client.
 * Differences: it works on any element marked `data-liquid` (links as well as buttons), and the SVG
 * and inverted label are only built the first time a button is used, so page load costs nothing.
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const NOISE = { x: 0.035, y: 0.08 };
const SPRING = { stiffness: 150, damping: 24 };
const TAP_HOLD = 320; // ms
const RING = { none: 0, grow: 1, recoil: 2, escape: 3 } as const;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const approach = (dt: number, time: number) => 1 - Math.exp(-dt / time);
let count = 0;

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, String(value));
  return el;
}

/**
 * Copies the label into the inverted layer. Text becomes `data-liquid-text`, drawn by CSS, so the
 * words are in the page only once for screen readers, search and copy.
 */
function copyLabel(source: Element, dest: Element) {
  const copy = document.createDocumentFragment();
  source.childNodes.forEach((node) => copy.append(node.cloneNode(true)));
  copy.normalize();
  copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  for (const text of texts) {
    if (!text.data.trim()) continue;
    const span = document.createElement("span");
    span.dataset.liquidText = text.data;
    text.replaceWith(span);
  }
  dest.replaceChildren(copy);
}

class Liquid {
  private blob = svg("ellipse", { rx: 0, ry: 0, class: "liquid-blob" });
  private clip = svg("ellipse", { rx: 0, ry: 0 });
  private ring = svg("circle", { r: 0, class: "liquid-ring" });
  private noise = svg("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: `${NOISE.x} ${NOISE.y}`,
    numOctaves: 2,
    seed: 8,
    result: "noise",
  });
  private displace = svg("feDisplacementMap", {
    in: "SourceGraphic",
    in2: "noise",
    scale: 5,
    xChannelSelector: "R",
    yChannelSelector: "G",
  });
  private calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  private hovered = false;
  private focused = false;
  private frame = 0;
  private last = 0;
  private time = 0;
  private x = 0;
  private y = 0;
  private radius = 0;
  private velocity = 0;
  private speed = 0;
  private targetSpeed = 0;
  private angle = 0;
  private targetAngle = 0;
  private stretch = 1;
  private pointer = { x: 0, y: 0, time: 0 };
  private wave = {
    phase: RING.none as number,
    progress: 0,
    x: 0,
    y: 0,
    angle: 0,
    peak: 0.58,
    dip: 0.86,
    rate: 1,
  };

  constructor(
    private host: HTMLElement,
    layer: HTMLElement,
    label: HTMLElement,
  ) {
    const id = `liquid-${++count}`;
    const filter = svg("filter", {
      id: `${id}-filter`,
      x: "-35%",
      y: "-45%",
      width: "170%",
      height: "190%",
      "color-interpolation-filters": "sRGB",
    });
    filter.append(this.noise, this.displace);
    const clipPath = svg("clipPath", { id: `${id}-clip`, clipPathUnits: "userSpaceOnUse" });
    clipPath.append(this.clip);
    const defs = svg("defs", {});
    defs.append(filter, clipPath);
    const root = svg("svg", { class: "liquid-svg", focusable: "false" });
    this.blob.setAttribute("filter", `url(#${id}-filter)`);
    this.ring.setAttribute("filter", `url(#${id}-filter)`);
    root.append(defs, this.blob, this.ring);

    const inverted = document.createElement("span");
    inverted.className = "liquid-inverted";
    inverted.style.clipPath = `url(#${id}-clip)`;
    copyLabel(label, inverted);
    // Keeps the copy right when the label changes, such as "Send message" → "Sending…"
    new MutationObserver(() => copyLabel(label, inverted)).observe(label, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
    });
    layer.replaceChildren(root, inverted);

    host.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "touch") this.follow(e);
    });
    host.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      this.moveTo(e);
      this.release();
    });
    host.addEventListener("pointercancel", () => this.release());
    host.addEventListener("pointerup", (e) => {
      // A tap is over in an instant: hold the fill long enough to be seen
      if (e.pointerType === "touch") window.setTimeout(() => this.release(), TAP_HOLD);
    });
    host.addEventListener("blur", () => {
      this.focused = false;
      this.run();
    });
    window.addEventListener("blur", () => {
      this.focused = false;
      this.release();
    });
  }

  private get active() {
    return (this.hovered || this.focused) && !this.host.matches(":disabled");
  }

  /** Screen position → the button's own CSS pixels, whatever scale it is drawn at. */
  private moveTo(e: PointerEvent) {
    const rect = this.host.getBoundingClientRect();
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!rect.width || !rect.height) return;
    this.x = clamp(((e.clientX - rect.left) * w) / rect.width, 0, w);
    this.y = clamp(((e.clientY - rect.top) * h) / rect.height, 0, h);
  }

  private follow(e: PointerEvent) {
    this.hovered = true;
    this.moveTo(e);
    const now = performance.now();
    if (this.pointer.time) {
      const dx = e.clientX - this.pointer.x;
      const dy = e.clientY - this.pointer.y;
      const distance = Math.hypot(dx, dy);
      this.targetSpeed = clamp(distance / Math.max(8, now - this.pointer.time) / 1.65, 0, 1);
      if (distance > 0.5) this.targetAngle = Math.atan2(dy, dx) * (180 / Math.PI);
    }
    this.pointer = { x: e.clientX, y: e.clientY, time: now };
    this.run();
  }

  private release() {
    this.hovered = false;
    this.pointer.time = 0;
    this.run();
  }

  enter(e: PointerEvent) {
    if (e.pointerType !== "touch") this.follow(e);
  }

  press(e: PointerEvent) {
    if (this.host.matches(":disabled")) return;
    this.hovered = true;
    this.moveTo(e);
    const dx = this.x - this.host.clientWidth / 2;
    const dy = this.y - this.host.clientHeight / 2;
    this.wave = {
      phase: RING.grow,
      progress: 0,
      x: this.x,
      y: this.y,
      angle: (Math.hypot(dx, dy) > 2 ? Math.atan2(dy, dx) : -Math.PI / 2) + (Math.random() - 0.5) * 0.85,
      peak: 0.56 + Math.random() * 0.09,
      dip: 0.82 + Math.random() * 0.08,
      rate: 0.92 + Math.random() * 0.22,
    };
    this.noise.setAttribute("seed", String(Math.floor(Math.random() * 9999) + 1));
    this.velocity += 130 + Math.random() * 50;
    this.run();
  }

  focus() {
    this.focused = true;
    if (!this.hovered) {
      this.x = this.host.clientWidth / 2;
      this.y = this.host.clientHeight / 2;
    }
    this.run();
  }

  private run() {
    if (!this.frame) this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.frame = 0;
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!this.host.isConnected || !w || !h) {
      this.last = 0;
      return;
    }
    const dt = this.last ? clamp((now - this.last) / 1000, 1 / 240, 1 / 30) : 1 / 60;
    this.last = now;
    this.time += dt;
    const calm = this.calm.matches;
    const { active } = this;

    this.speed += (this.targetSpeed - this.speed) * approach(dt, 0.105);
    this.targetSpeed = 0;
    const breathing = this.hovered && !calm ? Math.sin(this.time * 2.8) * 0.04 : 0;
    this.stretch += (1 + this.speed * 0.55 + breathing - this.stretch) * approach(dt, 0.08);
    this.angle += (((this.targetAngle - this.angle + 540) % 360) - 180) * approach(dt, 0.075);

    const reach = Math.hypot(Math.max(this.x, w - this.x), Math.max(this.y, h - this.y));
    const target = active ? reach * Math.sqrt(this.stretch) * 1.14 : 0;
    if (calm) {
      this.radius = target;
      this.velocity = 0;
      this.wave.phase = RING.none;
    } else {
      this.velocity += ((target - this.radius) * SPRING.stiffness - this.velocity * SPRING.damping) * dt;
      this.radius += this.velocity * dt;
      if (this.radius < 0) this.radius = this.velocity = 0;
      this.advanceWave(dt, w, h);
    }

    const moving = !calm && (active || this.wave.phase !== RING.none || this.radius > 0.1);
    if (!moving && !active) {
      this.radius = this.velocity = this.speed = 0;
      this.stretch = 1;
    }
    this.draw(calm, w, h);
    if (moving) this.run();
    else this.last = 0;
  };

  private advanceWave(dt: number, w: number, h: number) {
    const { wave } = this;
    if (wave.phase === RING.none) return;
    const rates = [0, 3.8, 7.8, 3.5];
    wave.progress += dt * rates[wave.phase] * wave.rate;
    if (wave.phase === RING.escape) {
      const glide = Math.max(w, h) * 1.55 * dt * wave.rate;
      wave.x += Math.cos(wave.angle) * glide;
      wave.y += Math.sin(wave.angle) * glide;
    }
    if (wave.progress >= 1) {
      wave.progress = 0;
      wave.phase = wave.phase === RING.escape ? RING.none : wave.phase + 1;
    }
  }

  private draw(calm: boolean, w: number, h: number) {
    const t = this.time;
    const jx = calm ? 0 : Math.sin(t * 3.7) * 2.2 + Math.sin(t * 7.1 + 1.2) * 1.4 + Math.cos(t * 11.3) * 0.8;
    const jy = calm ? 0 : Math.cos(t * 3.1) * 1.8 + Math.sin(t * 6.3 + 2.4) * 1.2 + Math.sin(t * 13.1) * 0.6;
    const cx = (this.x + jx).toFixed(2);
    const cy = (this.y + jy).toFixed(2);
    const axis = Math.sqrt(this.stretch);
    for (const el of [this.blob, this.clip]) {
      el.setAttribute("cx", cx);
      el.setAttribute("cy", cy);
      el.setAttribute("rx", (this.radius * axis).toFixed(2));
      el.setAttribute("ry", (this.radius / axis).toFixed(2));
      el.setAttribute("transform", `rotate(${this.angle.toFixed(2)} ${cx} ${cy})`);
    }

    const { wave } = this;
    if (!calm) {
      const breath = Math.sin(t * 2.5) * 0.12;
      this.noise.setAttribute(
        "baseFrequency",
        `${(NOISE.x * (1 + breath)).toFixed(4)} ${(NOISE.y * (1 - breath)).toFixed(4)}`,
      );
    }
    const churn = wave.phase === RING.none ? 0 : (1 - wave.progress) * 18;
    const scale = calm ? 0 : 4.5 + this.speed * 18 + Math.sin(t * 4) * 1.5 + churn;
    this.displace.setAttribute("scale", scale.toFixed(2));

    this.ring.style.display = wave.phase === RING.none ? "none" : "block";
    if (wave.phase === RING.none) return;
    const p = wave.progress;
    const peak = Math.min(w, h) * wave.peak;
    const dip = peak * wave.dip;
    let [r, opacity, stroke] = [0, 0, 0];
    if (wave.phase === RING.grow) {
      [r, opacity, stroke] = [(1 - (1 - p) ** 3) * peak, 0.95 - p * 0.12, 2.6 - p * 0.3];
    } else if (wave.phase === RING.recoil) {
      [r, opacity, stroke] = [peak - Math.sin(p * Math.PI) * (peak - dip), 0.88, 2.3];
    } else {
      [r, opacity, stroke] = [
        dip + p * Math.max(w, h) * 0.85,
        0.88 * (1 - p),
        Math.max(1, 2.3 * (1 - p * 0.6)),
      ];
    }
    this.ring.setAttribute("cx", (wave.x + jx / 2).toFixed(2));
    this.ring.setAttribute("cy", (wave.y + jy / 2).toFixed(2));
    this.ring.setAttribute("r", r.toFixed(2));
    this.ring.setAttribute("opacity", opacity.toFixed(2));
    this.ring.style.strokeWidth = `${stroke.toFixed(2)}px`;
  }
}

const instances = new WeakMap<HTMLElement, Liquid>();

function liquidFor(target: EventTarget | null) {
  const host = target instanceof Element ? target.closest<HTMLElement>("[data-liquid]") : null;
  if (!host) return null;
  let liquid = instances.get(host);
  if (!liquid) {
    const layer = host.querySelector<HTMLElement>("[data-liquid-layer]");
    const label = host.querySelector<HTMLElement>("[data-liquid-label]");
    if (!layer || !label) return null;
    liquid = new Liquid(host, layer, label);
    instances.set(host, liquid);
  }
  return { host, liquid };
}

/** Listens once for the whole page, so buttons added later (menus, dialogs) work too. */
export function startLiquidButtons() {
  const over = (e: PointerEvent) => {
    const hit = liquidFor(e.target);
    if (hit && !hit.host.contains(e.relatedTarget as Node | null)) hit.liquid.enter(e);
  };
  const down = (e: PointerEvent) => liquidFor(e.target)?.liquid.press(e);
  const focus = (e: FocusEvent) => {
    if (e.target instanceof Element && e.target.matches("[data-liquid]:focus-visible"))
      liquidFor(e.target)?.liquid.focus();
  };
  document.addEventListener("pointerover", over, { passive: true });
  document.addEventListener("pointerdown", down, { passive: true });
  document.addEventListener("focusin", focus);
  return () => {
    document.removeEventListener("pointerover", over);
    document.removeEventListener("pointerdown", down);
    document.removeEventListener("focusin", focus);
  };
}
