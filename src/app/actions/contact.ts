"use server";

import { contactSchema, type ContactInput } from "@/lib/contact-schema";

/**
 * TODO: CONNECT A REAL DELIVERY SERVICE BEFORE LAUNCH (Resend, Formspree, a CRM…).
 * Right now a submission is only written to the server log. Nobody is notified.
 */
export async function submitContact(input: ContactInput): Promise<{ ok: boolean }> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false };
  console.info("[contact] new enquiry (not delivered anywhere yet)", parsed.data);
  return { ok: true };
}
