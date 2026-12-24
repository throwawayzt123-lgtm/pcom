import { z } from "zod";
import { CONTACT_COPY, SERVICES } from "@/config/site";

const serviceTitles = SERVICES.map((s) => s.title) as [string, ...string[]];

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Keep your name under 80 characters"),
  brand: z
    .string()
    .trim()
    .min(2, "Enter your brand or store name")
    .max(120, "Keep this under 120 characters"),
  email: z.email("Enter an email address like name@example.com").max(160, "Enter a shorter email address"),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a number with country code, like +92 300 1234567"),
  revenue: z.enum(CONTACT_COPY.revenue, "Choose a revenue range"),
  services: z.array(z.enum(serviceTitles)).min(1, "Choose at least one service"),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(2000, "Keep your message under 2,000 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;
