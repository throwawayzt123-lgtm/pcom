/* Layout reference: 21st.dev "Testimonials Marquee" (@shadcnspace, 19852) */
import { Icon } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/ui/marquee";
import { Pausable } from "@/components/ui/pausable";
import { SectionHeading } from "@/components/ui/section-heading";
import { TESTIMONIALS, TESTIMONIALS_INTRO } from "@/config/site";

function Card({ name, role, quote }: (typeof TESTIMONIALS)[number]) {
  return (
    <figure className="mx-2.5 flex w-[min(26rem,82vw)] shrink-0 flex-col justify-between rounded-lg border border-line bg-bg p-6 sm:p-8">
      <div>
        <div role="img" aria-label="5 out of 5 stars" className="mb-4 flex gap-1 text-lg text-primary">
          {Array.from({ length: 5 }, (_, i) => (
            <Icon key={i} name="ri-star-fill" />
          ))}
        </div>
        <blockquote className="text-base leading-relaxed sm:text-lg">“{quote}”</blockquote>
      </div>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary-text"
        >
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <span className="text-sm leading-snug">
          <span className="block font-bold">{name}</span>
          <span className="text-ink-muted">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Repeats fill the row on wide screens; only the first set is exposed to assistive tech. */
function Row({ offset, exposed, reverse }: { offset: number; exposed?: boolean; reverse?: boolean }) {
  const items = TESTIMONIALS.map((_, i) => TESTIMONIALS[(i + offset) % TESTIMONIALS.length]);
  return (
    <Marquee seconds={60} reverse={reverse}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex" aria-hidden={!(exposed && copy === 0)}>
          {items.map((t) => (
            <Card key={t.name} {...t} />
          ))}
        </div>
      ))}
    </Marquee>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-surface py-[var(--section-y)]"
    >
      <Container>
        <SectionHeading id="testimonials-title" {...TESTIMONIALS_INTRO} className="mb-12 md:mb-20" />
      </Container>
      <Pausable className="grid gap-5">
        <Row offset={0} exposed />
        <Row offset={1} reverse />
      </Pausable>
      <Container className="hidden gap-5 motion-reduce:grid lg:grid-cols-3 [&_figure]:mx-0 [&_figure]:w-full">
        {TESTIMONIALS.map((t) => (
          <Card key={t.name} {...t} />
        ))}
      </Container>
    </section>
  );
}
