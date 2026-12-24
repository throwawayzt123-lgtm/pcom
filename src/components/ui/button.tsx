import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const styles = {
  base: "group/btn relative isolate inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-center text-[0.95rem] leading-tight font-bold transition-[translate,scale,box-shadow,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.96] disabled:opacity-70",
  primary: "liquid-ink bg-primary text-on-primary hover:shadow-soft",
  outline: "liquid-brand border border-field-line bg-bg/60 text-ink hover:border-primary hover:shadow-soft",
};

type Variant = "primary" | "outline";

export const buttonClass = (variant: Variant = "primary", className?: string) =>
  cn(styles.base, styles[variant], className);

export function Icon({ name, className }: { name: string; className?: string }) {
  return <i aria-hidden="true" className={cn(name, className, "leading-none")} />;
}

/**
 * Goes inside any link or button marked `data-liquid`. lib/liquid.ts fills the empty layer
 * the first time the button is used. Fill colours: the `liquid-*` classes in globals.css.
 */
export function LiquidLabel({ children }: { children: ReactNode }) {
  return (
    <>
      <span data-liquid-label="">{children}</span>
      <span data-liquid-layer="" aria-hidden="true" />
    </>
  );
}

export function Button({
  variant,
  className,
  children,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button type={type} data-liquid="" className={buttonClass(variant, className)} {...props}>
      <LiquidLabel>{children}</LiquidLabel>
    </button>
  );
}

type LinkProps = ComponentProps<"a"> & { variant?: Variant; icon?: string };

/** Link styled as a button. External links open in a new tab. */
export function ButtonLink({ variant, icon, className, children, href, ...props }: LinkProps) {
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      data-liquid=""
      className={buttonClass(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <LiquidLabel>
        {icon && (
          <Icon
            name={icon}
            className="text-xl transition-transform duration-200 group-hover/btn:-translate-y-0.5"
          />
        )}
        {children}
      </LiquidLabel>
    </a>
  );
}
