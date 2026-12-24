"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Icon, LiquidLabel } from "@/components/ui/button";
import { CTA, SITE } from "@/config/site";
import { DURATION, EASE } from "@/lib/motion";

/** Appears after the hero, and steps aside at the contact form, which has its own WhatsApp options. */
export function WhatsappFab() {
  const { scrollY } = useScroll();
  const [shown, setShown] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const contact = document.getElementById("contact");
    const atContact = !!contact && contact.getBoundingClientRect().top < window.innerHeight * 0.6;
    setShown(y > window.innerHeight * 0.9 && !atContact);
  });
  return (
    <motion.a
      href={SITE.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={CTA.whatsapp}
      data-liquid=""
      initial={false}
      animate={{ scale: shown ? 1 : 0.6, opacity: shown ? 1 : 0, visibility: shown ? "visible" : "hidden" }}
      transition={{ duration: DURATION.base, ease: EASE.outExpo }}
      className="liquid-ink fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] isolate z-30 grid size-14 place-items-center overflow-hidden rounded-full bg-primary text-3xl text-on-primary shadow-glow sm:right-6 sm:bottom-6"
    >
      <LiquidLabel>
        <Icon name="ri-whatsapp-line" />
      </LiquidLabel>
    </motion.a>
  );
}
