import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { CtaReveal } from "@/components/sections/cta-reveal";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";
import { JsonLd } from "@/components/layout/json-ld";

export default function Home() {
  return (
    <main id="main">
      <JsonLd />
      <Hero />
      <Stats />
      <About />
      <Services />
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
