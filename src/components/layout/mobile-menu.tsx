"use client";

import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { ButtonLink, Icon, LiquidLabel } from "@/components/ui/button";
import { CTA, navId, SITE } from "@/config/site";
import { fadeUp, maskReveal, stagger } from "@/lib/motion";
import { ThemeToggle } from "./theme-toggle";

const iconButton =
  "liquid-brand relative isolate grid size-11 place-items-center overflow-hidden rounded-full border border-field-line bg-bg text-xl lg:hidden";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    // Never leave the sheet open when the desktop nav takes over
    const mql = window.matchMedia("(min-width: 1024px)");
    const close = () => mql.matches && setOpen(false);
    mql.addEventListener("change", close);
    return () => {
      lenis?.start();
      mql.removeEventListener("change", close);
    };
  }, [open, lenis]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Wait for the dialog to release its scroll lock before moving
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      history.pushState(null, "", `#${id}`);
      el.focus({ preventScroll: true });
      if (lenis) lenis.scrollTo(el);
      else el.scrollIntoView();
    }, 60);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger data-liquid="" className={iconButton} aria-label="Open menu">
        <LiquidLabel>
          <Icon name="ri-menu-4-line" />
        </LiquidLabel>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          data-lenis-prevent
          onCloseAutoFocus={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-bg px-[var(--container-pad)] pt-4 pb-8 lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <Dialog.Title className="min-w-0 font-display text-[clamp(0.8rem,3.9vw,1.125rem)] font-extrabold">
              {SITE.name}
            </Dialog.Title>
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />
              <Dialog.Close data-liquid="" className={iconButton} aria-label="Close menu">
                <LiquidLabel>
                  <Icon name="ri-close-line" />
                </LiquidLabel>
              </Dialog.Close>
            </div>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-1 flex-col justify-between gap-8 pt-8"
          >
            <ul>
              {SITE.nav.map((label) => (
                <li key={label} className="overflow-hidden border-b border-line">
                  <motion.a
                    variants={maskReveal}
                    href={`#${navId(label)}`}
                    onClick={go(navId(label))}
                    className="display flex min-h-14 items-center py-2 text-[clamp(1.9rem,9vw,3rem)]"
                  >
                    {label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div variants={fadeUp} className="grid gap-4">
              <div className="grid text-ink-muted">
                <a className="flex min-h-11 items-center gap-2" href={SITE.contact.phoneHref}>
                  <Icon name="ri-phone-line" /> {SITE.contact.phone}
                </a>
                <a className="flex min-h-11 items-center gap-2" href={SITE.contact.emailHref}>
                  <Icon name="ri-mail-line" /> {SITE.contact.email}
                </a>
              </div>
              <ButtonLink href={SITE.contact.whatsappHref} icon="ri-whatsapp-line">
                {CTA.whatsapp}
              </ButtonLink>
            </motion.div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
