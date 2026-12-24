/* Layout reference: 21st.dev "Tilt" (Motion Primitives, 1448) */
import { MediaImage } from "@/components/ui/media-image";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TiltCard } from "@/components/ui/tilt-card";
import { PORTFOLIO, PORTFOLIO_INTRO } from "@/config/site";
import { cn } from "@/lib/utils";

/** "+420% GMV growth" → prefix, number, suffix and label, so the number can count up. */
function parseResult(result: string) {
  const [figure, ...label] = result.split(" ");
  const match = figure.match(/^([^\d]*)([\d.]+)(.*)$/);
  if (!match) return { label: result };
  const [, prefix, number, suffix] = match;
  return {
    label: label.join(" "),
    stat: { prefix, suffix, value: Number(number), decimals: number.split(".")[1]?.length ?? 0 },
  };
}

export function Portfolio() {
  return (
    <Section
      id="portfolio"
      eyebrow={PORTFOLIO_INTRO.eyebrow}
      title={PORTFOLIO_INTRO.title}
      className="bg-surface"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {PORTFOLIO.map((item, i) => (
          <Reveal key={item.title} className={cn(i === 1 && "lg:translate-y-12")}>
            <TiltCard>
              <article
                data-cursor="View"
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-bg shadow-soft transition-shadow duration-500 hover:shadow-glow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <MediaImage
                    media={item.image}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="transition-transform duration-900 ease-expo group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-bg px-3.5 py-1.5 text-sm font-bold text-ink">
                    {item.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="display text-h3 leading-[1.05] tracking-[-0.03em]">{item.title}</h3>
                  <ul className="mt-6 grid gap-3">
                    {item.results.map((result) => {
                      const { label, stat } = parseResult(result);
                      return (
                        <li
                          key={result}
                          className="flex items-baseline justify-between gap-4 border-t border-line pt-3"
                        >
                          <span className="text-ink-muted">{label}</span>
                          {stat && (
                            <span className="font-mono text-2xl font-bold text-primary-text">
                              <NumberTicker {...stat} />
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
