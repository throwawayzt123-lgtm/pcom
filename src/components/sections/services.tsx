/* Based on 21st.dev "Scroll Stacking Cards" (@kedhareswer, 44650): same pose idea (cards land flat,
   then tip back and shrink), rebuilt with position: sticky + Motion instead of GSAP. See service-stack.tsx. */
import { Section } from "@/components/ui/section";
import { SERVICES_INTRO } from "@/config/site";
import { ServiceStack } from "./service-stack";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow={SERVICES_INTRO.eyebrow}
      title={SERVICES_INTRO.title}
      className="bg-surface"
    >
      <ServiceStack />
    </Section>
  );
}
