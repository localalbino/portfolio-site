import {
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

export interface InlineCodeProps extends ComponentPropsWithoutRef<"code"> {
  backticks?: boolean;
}

export function InlineCode({
  backticks = true,
  className,
  children,
  ...props
}: InlineCodeProps) {
  return (
    <code
      className={cn(
        "rounded-[2px] bg-surface-alt py-[0.06em] font-mono text-[0.9em] text-code",
        backticks ? "px-1" : "px-1.5",
        className,
      )}
      {...props}
    >
      {backticks && (
        <span aria-hidden="true" className="select-none text-fg-subtle">
          `
        </span>
      )}
      {children}
      {backticks && (
        <span aria-hidden="true" className="select-none text-fg-subtle">
          `
        </span>
      )}
    </code>
  );
}

export interface InlineCodeListProps extends ComponentPropsWithoutRef<"div"> {
  items: readonly string[];
  backticks?: boolean;
  separator?: string | false;
}

export function InlineCodeList({
  items,
  backticks = true,
  separator = ",",
  className,
  ...props
}: InlineCodeListProps) {
  return (
    <div
      className={cn("flex flex-wrap gap-x-1.5 gap-y-2", className)}
      {...props}
    >
      {items.map((item, index) => (
        <span key={item} className="inline-flex items-baseline">
          <InlineCode backticks={backticks}>{item}</InlineCode>
          {separator !== false && index < items.length - 1 && (
            <span
              aria-hidden="true"
              className="select-none font-mono text-[0.9em] text-fg-subtle"
            >
              {separator}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function countNewlines(node: ReactNode): number {
  if (typeof node === "string") {
    let count = 0;
    for (let i = 0; i < node.length; i++) {
      if (node.charCodeAt(i) === 10) count++;
    }
    return count;
  }
  if (Array.isArray(node)) {
    return node.reduce<number>((sum, item) => sum + countNewlines(item), 0);
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return countNewlines(node.props.children);
  }
  return 0;
}

export interface CodeBlockProps extends ComponentPropsWithoutRef<"pre"> {
  filename?: string;
  language?: string;
  showLineNumbers?: boolean;
  startLine?: number;
  children: ReactNode;
}

export function CodeBlock({
  filename,
  language,
  showLineNumbers = true,
  startLine = 1,
  className,
  children,
  ...props
}: CodeBlockProps) {
  const hasHeader = Boolean(filename || language);
  const lineCount = showLineNumbers ? countNewlines(children) + 1 : 0;

  return (
    <div className="overflow-hidden rounded-[2px] bg-surface-dark">
      {hasHeader && (
        <div className="flex items-center justify-between bg-surface-float px-3.5 py-1.5 font-mono text-xs">
          <span className="flex items-center gap-2 text-fg-sand">
            <span aria-hidden="true" className="text-accent">
              ▸
            </span>
            <span>{filename ?? ""}</span>
          </span>
          {language && (
            <span className="text-fg-muted">
              <span aria-hidden="true" className="text-fg-subtle">
                [
              </span>
              {language}
              <span aria-hidden="true" className="text-fg-subtle">
                ]
              </span>
            </span>
          )}
        </div>
      )}
      <div className="flex overflow-x-auto font-mono text-[13.5px] leading-[1.7]">
        {showLineNumbers && lineCount > 0 && (
          <div
            aria-hidden="true"
            className="select-none bg-surface-dark px-3 py-3.5 text-right text-fg-subtle tabular-nums"
          >
            {Array.from({ length: lineCount }, (_, index) => (
              <div key={startLine + index}>{startLine + index}</div>
            ))}
          </div>
        )}
        <pre
          className={cn(
            "min-w-0 flex-1 whitespace-pre px-4 py-3.5 text-fg",
            className,
          )}
          {...props}
        >
          <code>{children}</code>
        </pre>
      </div>
    </div>
  );
}
