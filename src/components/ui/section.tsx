import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

type Props = {
  id: string;
  eyebrow: string;
  title: readonly string[];
  children: ReactNode;
  className?: string;
};

/** Standard section: consistent spacing, container and heading. */
export function Section({ id, eyebrow, title, children, className }: Props) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={headingId}
      className={cn("relative py-[var(--section-y)]", className)}
    >
      <Container>
        <SectionHeading id={headingId} eyebrow={eyebrow} title={title} className="mb-12 md:mb-20" />
        {children}
      </Container>
    </section>
  );
}
