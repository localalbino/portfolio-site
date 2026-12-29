import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";
import { toneClasses, type TextTone } from "./tones";

type HeadingTag = "h1" | "h2" | "h3" | "h4";

const headingSizes: Record<HeadingTag, string> = {
  h1: "font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-snug",
  h2: "font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug",
  h3: "font-display text-base sm:text-lg font-semibold tracking-[-0.01em] leading-snug",
  h4: "font-display text-sm sm:text-[15px] font-semibold leading-snug",
};

const headingPrefixes: Record<HeadingTag, string> = {
  h1: "#",
  h2: "##",
  h3: "###",
  h4: "####",
};

const defaultHeadingTones: Record<HeadingTag, TextTone> = {
  h1: "accent",
  h2: "sand",
  h3: "strong",
  h4: "default",
};

export interface DisplayProps extends ComponentPropsWithoutRef<"h1"> {
  as?: "h1" | "h2" | "p";
  tone?: TextTone;
  cursor?: boolean;
}

export function Display({
  as: Tag = "h1",
  tone = "accent",
  cursor = false,
  className,
  children,
  ...props
}: DisplayProps) {
  return (
    <Tag
      className={cn(
        "font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.18]",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
      {cursor && (
        <span
          aria-hidden="true"
          className="ml-2 inline-block h-[0.88em] w-[0.52em] translate-y-[0.08em] bg-accent align-baseline motion-safe:animate-[cursor-blink_1.1s_steps(1)_infinite]"
        />
      )}
    </Tag>
  );
}

export interface HeadingProps
  extends Omit<ComponentPropsWithoutRef<"h2">, "prefix"> {
  as?: HeadingTag;
  size?: HeadingTag;
  tone?: TextTone;
  prefix?: boolean;
}

export function Heading({
  as: Tag = "h2",
  size,
  tone,
  prefix = true,
  className,
  children,
  ...props
}: HeadingProps) {
  const visualLevel = size ?? Tag;
  const resolvedTone = tone ?? defaultHeadingTones[visualLevel];

  return (
    <Tag
      className={cn(
        headingSizes[visualLevel],
        toneClasses[resolvedTone],
        className,
      )}
      {...props}
    >
      {prefix && (
        <span
          aria-hidden="true"
          className="mr-[0.45em] select-none font-normal text-fg-subtle"
        >
          {headingPrefixes[visualLevel]}
        </span>
      )}
      {children}
    </Tag>
  );
}

export interface EyebrowProps
  extends Omit<ComponentPropsWithoutRef<"p">, "prefix"> {
  as?: "p" | "span" | "div";
  tone?: TextTone;
  prefix?: string | false;
}

export function Eyebrow({
  as: Tag = "p",
  tone = "sand",
  prefix = "--",
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.14em]",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {prefix !== false && (
        <span aria-hidden="true" className="mr-1.5 select-none text-fg-subtle">
          {prefix}
        </span>
      )}
      {children}
    </Tag>
  );
}
