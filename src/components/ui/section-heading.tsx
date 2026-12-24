import { cn } from "@/lib/utils";
import { MaskText } from "./mask-text";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[0.8rem] leading-snug font-bold tracking-[0.2em] text-ink-muted uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
      {children}
    </p>
  );
}

type Props = { eyebrow: string; title: readonly string[]; id?: string; className?: string };

export function SectionHeading({ eyebrow, title, id, className }: Props) {
  return (
    <div className={className}>
      <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
      <h2 id={id} className="display text-h2">
        <MaskText lines={title} />
      </h2>
    </div>
  );
}
