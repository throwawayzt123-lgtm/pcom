"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CONTACT_COPY, SITE } from "@/config/site";
import { DURATION, EASE } from "@/lib/motion";
import { Icon, LiquidLabel } from "./button";

const c = SITE.contact;
const CARDS = [
  { icon: "ri-phone-line", label: "Phone", value: c.phone, href: c.phoneHref },
  { icon: "ri-whatsapp-line", label: "WhatsApp", value: c.phone, href: c.whatsappHref },
  { icon: "ri-mail-line", label: "Email", value: c.email, href: c.emailHref },
  { icon: "ri-map-pin-line", label: "Location", value: c.location },
];

export function ContactCards() {
  const [toast, setToast] = useState<{ id: number; text: string }>();

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(undefined), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const copy = async (label: string, value: string) => {
    let text: string = `${label} ${CONTACT_COPY.copied}`;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      text = CONTACT_COPY.copyFailed;
    }
    setToast({ id: Date.now(), text });
  };

  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {CARDS.map(({ icon, label, value, href }) => (
          <li
            key={label}
            className="flex items-center gap-3 rounded-lg border border-line bg-surface p-3 sm:p-4 xl:gap-4 xl:p-5"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-xl text-primary-text sm:size-12">
              <Icon name={icon} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-ink-muted">{label}</span>
              {href ? (
                <a
                  href={href}
                  className="-mt-1.5 -mb-3 flex min-h-11 items-center text-[0.88rem] font-bold wrap-anywhere underline-offset-4 hover:underline xl:text-base"
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {value}
                </a>
              ) : (
                <span className="font-bold">{value}</span>
              )}
            </span>
            <button
              type="button"
              data-liquid=""
              onClick={() => copy(label, value)}
              aria-label={`Copy ${label.toLowerCase()}`}
              className="liquid-brand relative isolate grid size-11 shrink-0 place-items-center overflow-hidden rounded-full text-xl text-ink-muted"
            >
              <LiquidLabel>
                <Icon name="ri-file-copy-line" />
              </LiquidLabel>
            </button>
          </li>
        ))}
      </ul>
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex justify-center">
        <AnimatePresence>
          {toast && (
            <motion.p
              key={toast.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: DURATION.base, ease: EASE.outExpo }}
              className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg shadow-deep"
            >
              {toast.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
