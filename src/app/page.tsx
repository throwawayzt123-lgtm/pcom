import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { CtaReveal } from "@/components/sections/cta-reveal";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { Process } from "@/components/sections/process";
import { ServiceSpiral } from "@/components/sections/service-spiral";
import { Services } from "@/components/sections/services";
import { Showcase } from "@/components/sections/showcase";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";
import { JsonLd } from "@/components/layout/json-ld";
import { SERVICES_LAYOUT } from "@/config/site";

export default function Home() {
  return (
    <main id="main">
      <JsonLd />
      <Hero />
      <Stats />
      <Showcase />
      <About />
      {SERVICES_LAYOUT !== "cards" && <ServiceSpiral />}
      {SERVICES_LAYOUT !== "spiral" && (
        <Services id={SERVICES_LAYOUT === "both" ? "services-cards" : "services"} />
      )}
      <Process />
      <Portfolio />
      <WhyUs />
      <Testimonials />
      <Faq />
      <CtaReveal />
      <Contact />
    </main>
  );
}
