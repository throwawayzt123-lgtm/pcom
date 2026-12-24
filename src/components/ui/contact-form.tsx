"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { submitContact } from "@/app/actions/contact";
import { CONTACT_COPY, SERVICES, SITE } from "@/config/site";
import type { ContactInput } from "@/lib/contact-schema";
import { DURATION, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button, Icon } from "./button";

/** The validation library is only needed once someone uses the form, so it loads on first focus. */
let validator: Promise<Resolver<ContactInput>> | undefined;
const loadValidator = () =>
  (validator ??= Promise.all([import("@hookform/resolvers/zod"), import("@/lib/contact-schema")]).then(
    ([{ zodResolver }, { contactSchema }]) => zodResolver(contactSchema),
    (error) => {
      validator = undefined; // allow a retry after a network failure
      throw error;
    },
  ));
const resolver: Resolver<ContactInput> = async (...args) => (await loadValidator())(...args);

const LABELS: Record<keyof ContactInput, string> = {
  name: "Name",
  brand: "Brand / Store name",
  email: "Email",
  whatsapp: "WhatsApp number",
  revenue: "Monthly revenue range",
  services: "Services interested in",
  message: "Message",
};
const FIELDS = Object.keys(LABELS) as (keyof ContactInput)[];

const inputClass =
  "min-h-12 w-full rounded-md border border-field-line bg-bg px-4 py-3 text-base text-ink transition-colors duration-200 hover:border-primary-text aria-invalid:border-danger";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-danger">
      <Icon name="ri-error-warning-line" className="mt-0.5 text-base" />
      {message}
    </p>
  );
}

function Field({
  name,
  error,
  className,
  children,
}: {
  name: keyof ContactInput;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-bold">
        {LABELS[name]}
      </label>
      {children}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

const whatsappLink = (v: ContactInput) => {
  const text = FIELDS.map((k) => `${LABELS[k]}: ${Array.isArray(v[k]) ? v[k].join(", ") : v[k]}`).join("\n");
  return `${SITE.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
};

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [showSummary, setShowSummary] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const focusSummary = useRef(false);

  // The summary appears a render or two after validation, so move focus once it exists
  useEffect(() => {
    if (!focusSummary.current || !summary.current) return;
    focusSummary.current = false;
    summary.current.focus();
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver,
    mode: "onTouched",
    shouldFocusError: false,
    defaultValues: { name: "", brand: "", email: "", whatsapp: "", services: [], message: "" },
  });

  const attrs = (name: keyof ContactInput) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  const onInvalid = () => {
    setShowSummary(true);
    focusSummary.current = true;
  };
  const onSubmit = async (values: ContactInput) => {
    setShowSummary(false);
    try {
      const { ok } = await submitContact(values);
      setStatus(ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };
  const onWhatsapp = (values: ContactInput) => {
    setShowSummary(false);
    window.open(whatsappLink(values), "_blank", "noopener,noreferrer");
  };

  const invalid = FIELDS.filter((f) => errors[f]);

  return (
    <div
      onFocus={() => void loadValidator().catch(() => {})}
      className="rounded-lg border border-line bg-surface p-5 sm:p-8"
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: DURATION.base, ease: EASE.outExpo }}
            className="grid min-h-96 place-content-center justify-items-center text-center"
          >
            <motion.span
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
              className="grid size-20 place-items-center rounded-full bg-primary text-4xl text-on-primary"
            >
              <Icon name="ri-check-line" />
            </motion.span>
            <h3 className="display mt-6 text-h3">{CONTACT_COPY.successTitle}</h3>
            <p className="mt-2 max-w-sm text-ink-muted">{CONTACT_COPY.successBody}</p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                reset();
                setStatus("idle");
              }}
            >
              {CONTACT_COPY.again}
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            noValidate
            onSubmit={(e) => void handleSubmit(onSubmit, onInvalid)(e)}
          >
            {showSummary && invalid.length > 0 && (
              <div
                ref={summary}
                tabIndex={-1}
                role="alert"
                className="mb-6 rounded-md border border-danger p-4"
              >
                <p className="font-bold text-danger">{CONTACT_COPY.errorTitle}</p>
                <ul className="mt-1">
                  {invalid.map((f) => (
                    <li key={f}>
                      <a
                        href={`#${f}`}
                        className="inline-flex min-h-8 items-center underline underline-offset-4"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(f)?.focus();
                        }}
                      >
                        {errors[f]?.message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="name" error={errors.name?.message}>
                <input {...attrs("name")} autoComplete="name" className={inputClass} />
              </Field>
              <Field name="brand" error={errors.brand?.message}>
                <input {...attrs("brand")} autoComplete="organization" className={inputClass} />
              </Field>
              <Field name="email" error={errors.email?.message}>
                <input {...attrs("email")} type="email" autoComplete="email" className={inputClass} />
              </Field>
              <Field name="whatsapp" error={errors.whatsapp?.message}>
                <input {...attrs("whatsapp")} type="tel" autoComplete="tel" className={inputClass} />
              </Field>
              <Field name="revenue" error={errors.revenue?.message} className="sm:col-span-2">
                <span className="relative block">
                  <select
                    {...attrs("revenue")}
                    defaultValue=""
                    className={cn(inputClass, "appearance-none pr-12")}
                  >
                    <option value="" disabled>
                      Select a range
                    </option>
                    {CONTACT_COPY.revenue.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                  <Icon
                    name="ri-arrow-down-s-line"
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-xl"
                  />
                </span>
              </Field>
              <fieldset
                className="sm:col-span-2"
                aria-describedby={errors.services ? "services-error" : undefined}
              >
                <legend className="mb-2 text-sm font-bold">{LABELS.services}</legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s, i) => (
                    <label
                      key={s.title}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-field-line bg-bg px-4 py-2 text-sm leading-tight font-semibold transition-colors duration-200 has-checked:border-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-primary-text"
                    >
                      <input
                        type="checkbox"
                        value={s.title}
                        className="peer sr-only"
                        {...register("services")}
                        id={i === 0 ? "services" : undefined}
                      />
                      <Icon name="ri-add-line" className="text-base peer-checked:hidden" />
                      <Icon name="ri-check-line" className="hidden text-base peer-checked:block" />
                      {s.title}
                    </label>
                  ))}
                </div>
                <FieldError id="services-error" message={errors.services?.message} />
              </fieldset>
              <Field name="message" error={errors.message?.message} className="sm:col-span-2">
                <textarea {...attrs("message")} rows={5} className={inputClass} />
              </Field>
            </div>
            {status === "failed" && (
              <p role="alert" className="mt-5 font-semibold text-danger">
                {CONTACT_COPY.serverError}
              </p>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button type="submit" disabled={isSubmitting} className="sm:flex-1">
                <Icon
                  name={isSubmitting ? "ri-loader-4-line" : "ri-send-plane-line"}
                  className={cn("text-xl", isSubmitting && "animate-spin")}
                />
                {isSubmitting ? CONTACT_COPY.submitting : CONTACT_COPY.submit}
              </Button>
              <Button
                variant="outline"
                onClick={(e) => void handleSubmit(onWhatsapp, onInvalid)(e)}
                className="sm:flex-1"
              >
                <Icon name="ri-whatsapp-line" className="text-xl" />
                {CONTACT_COPY.viaWhatsapp}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
