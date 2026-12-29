import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";

export interface BlockquoteProps extends ComponentPropsWithoutRef<"blockquote"> {
  citeLabel?: string;
}

export function Blockquote({
  citeLabel,
  className,
  children,
  ...props
}: BlockquoteProps) {
  return (
    <blockquote
      className={cn(
        "rounded-[2px] bg-surface-cursor px-4 py-3.5 italic text-fg-dim",
        className,
      )}
      {...props}
    >
      <div className="text-[14.5px] sm:text-[15px] leading-[1.75] text-fg-dim">
        {children}
      </div>
      {citeLabel && (
        <footer className="mt-2 not-italic font-mono text-xs text-fg-muted">
          <span aria-hidden="true" className="mr-1.5 text-fg-subtle">
            --
          </span>
          {citeLabel}
        </footer>
      )}
    </blockquote>
  );
}

export type ListProps =
  | ({ ordered?: false } & ComponentPropsWithoutRef<"ul">)
  | ({ ordered: true } & ComponentPropsWithoutRef<"ol">);

export function List(props: ListProps) {
  if (props.ordered) {
    const { ordered: _ordered, className, ...olProps } = props;
    return (
      <ol
        className={cn(
          "terminal-list-ordered list-none space-y-2 text-[14.5px] sm:text-[15px] text-fg",
          className,
        )}
        {...olProps}
      />
    );
  }

  const { ordered: _ordered, className, ...ulProps } = props;
  return (
    <ul
      className={cn(
        "terminal-list list-none space-y-2 text-[14.5px] sm:text-[15px] text-fg",
        className,
      )}
      {...ulProps}
    />
  );
}

export type ListItemProps = ComponentPropsWithoutRef<"li">;

export function ListItem({ className, ...props }: ListItemProps) {
  return <li className={cn("leading-[1.72]", className)} {...props} />;
}

export type DividerProps = ComponentPropsWithoutRef<"hr">;

export function Divider({ className, ...props }: DividerProps) {
  return (
    <hr
      className={cn("h-px border-0 bg-surface-visual", className)}
      {...props}
    />
  );
}
