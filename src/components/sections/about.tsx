/* Layout reference: 21st.dev "Scroll word reveal" (@motiondotdev, 24525) */
import { Icon } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ParallaxImage } from "@/components/ui/parallax-image";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextReveal } from "@/components/ui/text-reveal";
import { ABOUT } from "@/config/site";

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="relative py-[var(--section-y)]"
    >
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="about-title"
            eyebrow={ABOUT.eyebrow}
            title={ABOUT.title}
            className="[&_h2]:text-[clamp(1.35rem,6.4vw,3.3rem)] lg:[&_h2]:text-[clamp(1.85rem,3.05vw,2.8rem)]"
          />
        </div>
        <div>
          <TextReveal
            text={ABOUT.body}
            className="text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.3] font-semibold tracking-tight"
          />
          <Stagger className="mt-12 border-t border-line">
            {ABOUT.points.map((point) => (
              <Reveal inherit key={point} className="flex items-start gap-3 border-b border-line py-4">
                <Icon name="ri-check-line" className="mt-1 text-xl text-primary-text" />
                <p>{point}</p>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </Container>
      <Container className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 md:mt-24 md:grid-cols-12">
        <ParallaxImage
          media="aboutTeam"
          speed={6}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="col-span-2 aspect-[4/3] md:col-span-6"
        />
        <ParallaxImage
          media="aboutStudio"
          speed={12}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="aspect-[3/4] md:col-span-3 md:mt-20"
        />
        <ParallaxImage
          media="aboutBoxes"
          speed={9}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="aspect-[3/4] md:col-span-3 md:-mt-10"
        />
      </Container>
    </section>
  );
}
