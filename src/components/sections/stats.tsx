/* Layout reference: 21st.dev "Number Ticker – analytics stats cards" (@danielpetho, 20459) */
import { Container } from "@/components/ui/container";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { STATS } from "@/config/site";

export function Stats() {
  return (
    <section aria-label="Results in numbers" className="py-16 md:py-24">
      <Container>
        <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map(({ label, ...stat }, i) => (
            <Reveal
              inherit
              key={label}
              className="group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface p-5 sm:min-h-44 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="beam opacity-0 transition-opacity duration-300 [animation-play-state:paused] group-hover:opacity-100 group-hover:[animation-play-state:running]"
              />
              {i === 0 && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 animate-shimmer bg-linear-to-r from-transparent via-primary-soft to-transparent"
                />
              )}
              <p className="relative font-mono text-[clamp(1.75rem,4.4vw,3.5rem)] leading-none font-bold tracking-tighter">
                <NumberTicker {...stat} />
              </p>
              <p className="relative mt-6 text-sm leading-snug text-ink-muted sm:text-base">{label}</p>
            </Reveal>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
