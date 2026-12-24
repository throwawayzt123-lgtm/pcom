"use client";

/* Layout reference: 21st.dev "Scroll Reveal Image" (@unlumen, 24466). The logo mask is custom. */
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoCutout, setCutout } from "@/components/ui/logo-cutout";
import { MoneyCounter } from "@/components/ui/money-counter";
import { CTA, FINAL_CTA, SITE } from "@/config/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

export function CtaReveal() {
  const ref = useRef<HTMLElement>(null);
  const hole = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setCutout(hole.current, clamp01(p / 0.7)));
  const opacity = useTransform(scrollYProgress, [0.4, 0.68], reduced ? [1, 1] : [0, 1]);
  const y = useTransform(scrollYProgress, [0.4, 0.75], reduced ? [0, 0] : [60, 0]);

  // Keyboard users can tab here before the reveal has played: jump to the open state
  const showOnFocus = () => {
    const el = ref.current;
    if (!el || reduced || scrollYProgress.get() > 0.7) return;
    window.scrollTo({ top: el.offsetTop + el.offsetHeight - window.innerHeight });
  };

  return (
    <section ref={ref} aria-labelledby="cta-title" className="relative h-[260vh] motion-reduce:h-auto">
      <div className="sticky top-0 grid min-h-svh items-center overflow-hidden bg-primary text-on-primary motion-reduce:relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_80%_at_15%_10%,var(--brand-tertiary),transparent),radial-gradient(60%_70%_at_90%_90%,var(--primary-hover),transparent)]"
        />
        <motion.div style={{ opacity, y }} onFocusCapture={showOnFocus} className="relative py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2
                id="cta-title"
                className="display text-[clamp(1.45rem,6.8vw,4.4rem)] lg:text-[clamp(2.3rem,4vw,3.8rem)]"
              >
                {FINAL_CTA.title.map((line) => (
                  <span key={line} className="block">
                    {line}{" "}
                  </span>
                ))}
              </h2>
              <p className="mt-6 max-w-xl font-medium">{FINAL_CTA.body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href="#contact"
                  icon="ri-calendar-event-line"
                  className="liquid-light bg-on-primary text-on-media focus-visible:outline-on-primary"
                >
                  {CTA.call}
                </ButtonLink>
                <ButtonLink
                  href={SITE.contact.whatsappHref}
                  icon="ri-whatsapp-line"
                  variant="outline"
                  className="liquid-dark border-on-primary bg-transparent text-on-primary hover:border-on-primary focus-visible:outline-on-primary"
                >
                  {CTA.whatsapp}
                </ButtonLink>
              </div>
            </div>
            <MoneyCounter compact className="bg-bg text-ink" />
          </Container>
        </motion.div>
        <LogoCutout
          ref={hole}
          className="pointer-events-none absolute inset-0 size-full text-bg motion-reduce:hidden"
        />
      </div>
    </section>
  );
}
