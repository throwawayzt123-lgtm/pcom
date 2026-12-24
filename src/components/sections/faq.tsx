"use client";

/* Layout reference: 21st.dev "Two-Column FAQ" (@ln-dev7, 26910). Accordion: shadcn/ui pattern on Radix. */
import { Accordion } from "radix-ui";
import { ButtonLink, Icon } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQ, FAQ_INTRO, SITE } from "@/config/site";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[var(--section-y)]">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow={FAQ_INTRO.eyebrow}
            title={FAQ_INTRO.title}
            className="lg:[&_h2]:text-[clamp(2.4rem,4.8vw,4.6rem)]"
          />
          <div className="mt-10 max-w-md rounded-lg border border-line bg-surface p-6 sm:p-7">
            <h3 className="text-xl font-bold">{FAQ_INTRO.cardTitle}</h3>
            <p className="mt-1.5 mb-5 text-ink-muted">{FAQ_INTRO.cardBody}</p>
            <ButtonLink href={SITE.contact.whatsappHref} icon="ri-whatsapp-line">
              {FAQ_INTRO.cardAction}
            </ButtonLink>
          </div>
        </div>
        <Accordion.Root type="single" collapsible defaultValue={FAQ[0].q} className="border-t border-line">
          {FAQ.map((item) => (
            <Accordion.Item key={item.q} value={item.q} className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold transition-colors duration-200 hover:text-primary-text sm:text-xl">
                  {item.q}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-xl text-primary-text transition-transform duration-500 ease-expo group-data-[state=open]:rotate-45">
                    <Icon name="ri-add-line" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="accordion-content overflow-hidden">
                <p className="max-w-2xl pb-6 text-ink-muted">{item.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Container>
    </section>
  );
}
