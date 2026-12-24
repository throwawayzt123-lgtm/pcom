/* Based on 21st.dev "Animated 3D Perspective Hero with Floating Glass Layers" (@themeocean, 47332):
   the cursor-driven stage, its depth layers and the floating widgets live in hero-stage.tsx. */
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Magnetic } from "@/components/ui/magnetic";
import { Marquee } from "@/components/ui/marquee";
import { MoneyCounter } from "@/components/ui/money-counter";
import { Eyebrow } from "@/components/ui/section-heading";
import { CTA, HERO, SITE } from "@/config/site";
import { HeroStage } from "./hero-stage";
import { Spotlight } from "./spotlight";

export function Hero() {
  const last = HERO.lines.length - 1;
  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <Spotlight />
      <Container className="pt-28 pb-14 lg:pt-32">
        <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)]">
          <div className="[container-type:inline-size] min-w-0">
            <Eyebrow className="mb-6">{HERO.eyebrow}</Eyebrow>
            <h1 id="hero-title" className="display text-hero">
              {HERO.lines.map((line, i) => (
                <span
                  key={line}
                  className="intro-line -mb-[0.16em] block overflow-hidden pb-[0.16em] whitespace-nowrap"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <span>
                    {line}{" "}
                    {i === last && <em className="text-gradient pr-[0.05em] not-italic">{HERO.highlight}</em>}
                  </span>
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-xl text-ink-muted">{HERO.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Magnetic>
                <ButtonLink href="#contact" icon="ri-calendar-event-line" className="w-full sm:w-auto">
                  {CTA.call}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={SITE.contact.whatsappHref} variant="outline" icon="ri-whatsapp-line">
                {CTA.whatsapp}
              </ButtonLink>
            </div>
          </div>
          <HeroStage counter={<MoneyCounter />} />
        </div>
      </Container>
      <div className="border-y border-line bg-bg/60 py-5">
        <Marquee seconds={36}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {HERO.marquee.map((item) => (
                <li key={item} className="display flex items-center text-2xl whitespace-nowrap md:text-3xl">
                  <span className="px-7">{item}</span>
                  <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                </li>
              ))}
            </ul>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
