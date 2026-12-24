/* Layout reference: 21st.dev "Contact 01 – Project Inquiry Form" (@shadcnspace, 25224) */
import { ContactCards } from "@/components/ui/contact-cards";
import { ContactForm } from "@/components/ui/contact-form";
import { Section } from "@/components/ui/section";
import { CONTACT_COPY } from "@/config/site";

export function Contact() {
  return (
    <Section id="contact" eyebrow={CONTACT_COPY.eyebrow} title={CONTACT_COPY.title}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <ContactCards />
        <ContactForm />
      </div>
    </Section>
  );
}
