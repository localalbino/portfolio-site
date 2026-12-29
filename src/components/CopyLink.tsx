import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
import { cn } from "../lib/cn";

export interface CopyLinkProps
  extends Omit<ComponentPropsWithoutRef<"button">, "type" | "onClick"> {
  value: string;
  copiedLabel?: string;
  resetDelayMs?: number;
  subtle?: boolean;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

export function CopyLink({
  value,
  copiedLabel = "Copied!",
  resetDelayMs = 2000,
  subtle = false,
  className,
  children,
  title,
  "aria-label": ariaLabel,
  ...props
}: CopyLinkProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const ok = await copyTextToClipboard(value);
    if (!ok) return;

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, resetDelayMs);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={title ?? (copied ? "Copied to clipboard" : `Copy ${value}`)}
      aria-label={
        ariaLabel ?? (copied ? `${value} copied to clipboard` : `Copy ${value}`)
      }
      className={cn(
        "inline cursor-pointer border-0 bg-transparent p-0 font-mono transition-colors underline-offset-4",
        copied
          ? "text-success underline decoration-solid decoration-success/65"
          : cn(
              "text-link hover:text-link-hover",
              subtle
                ? "no-underline hover:underline hover:decoration-dashed decoration-link-hover/70"
                : "underline decoration-dashed decoration-link/55 hover:decoration-solid hover:decoration-link-hover",
            ),
        className,
      )}
      {...props}
    >
      <span aria-live="polite">{copied ? copiedLabel : children}</span>
    </button>
  );
}
