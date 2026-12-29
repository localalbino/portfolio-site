import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";
import { toneClasses, type TextTone } from "./tones";

const textSizes = {
  xs: "text-xs leading-relaxed",
  sm: "text-[13px] leading-[1.7]",
  base: "text-[14.5px] sm:text-[15px] leading-[1.78]",
  lg: "text-base sm:text-[17px] leading-[1.72]",
} as const;

export type TextSize = keyof typeof textSizes;

export interface TextProps extends ComponentPropsWithoutRef<"p"> {
  as?: "p" | "span" | "div";
  size?: TextSize;
  tone?: TextTone;
  mono?: boolean;
}

export function Text({
  as: Tag = "p",
  size = "base",
  tone = "default",
  mono = false,
  className,
  ...props
}: TextProps) {
  return (
    <Tag
      className={cn(
        "font-mono",
        textSizes[size],
        toneClasses[tone],
        mono && "font-mono",
        className,
      )}
      {...props}
    />
  );
}

export interface LeadProps extends ComponentPropsWithoutRef<"p"> {
  tone?: TextTone;
}

export function Lead({ tone = "dim", className, ...props }: LeadProps) {
  return (
    <p
      className={cn(
        "font-mono text-[15px] sm:text-base leading-[1.76]",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}

export interface LinkProps extends ComponentPropsWithoutRef<"a"> {
  external?: boolean;
  subtle?: boolean;
}

export function Link({
  external = false,
  subtle = false,
  className,
  rel,
  target,
  ...props
}: LinkProps) {
  const resolvedTarget = external ? (target ?? "_blank") : target;
  const resolvedRel = external ? (rel ?? "noopener noreferrer") : rel;

  return (
    <a
      target={resolvedTarget}
      rel={resolvedRel}
      className={cn(
        "text-link hover:text-link-hover transition-colors underline-offset-4",
        subtle
          ? "no-underline hover:underline hover:decoration-dashed decoration-link-hover/70"
          : "underline decoration-dashed decoration-link/55 hover:decoration-solid hover:decoration-link-hover",
        className,
      )}
      {...props}
    />
  );
}

export interface MarkProps extends ComponentPropsWithoutRef<"mark"> {
  variant?: "search" | "accent";
}

export function Mark({
  variant = "search",
  className,
  ...props
}: MarkProps) {
  return (
    <mark
      className={cn(
        "rounded-[2px] px-1 py-px",
        variant === "search"
          ? "bg-surface-search text-fg-strong"
          : "bg-type text-surface font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export type KbdProps = ComponentPropsWithoutRef<"kbd">;

export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center rounded-[2px] bg-surface-alt px-1.5 py-0.5 font-mono text-[0.84em] font-semibold leading-snug text-type",
        className,
      )}
      {...props}
    />
  );
}
