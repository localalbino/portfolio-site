import { cn } from "../lib/cn";
import { useTheme } from "../lib/theme";

export interface ThemeSwitcherProps {
  compact?: boolean;
  className?: string;
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-accent"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-accent"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

export function ThemeSwitcher({
  compact = false,
  className,
}: ThemeSwitcherProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const nextLabel = isDark ? "Dragonfly light" : "Firefly dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextLabel} theme`}
      title={`Switch to ${nextLabel} theme`}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-[2px] bg-surface-alt font-mono text-xs text-fg-dim transition-colors hover:bg-surface-visual hover:text-fg-strong",
        compact ? "p-1.5" : "px-2.5 py-1.5",
        className,
      )}
    >
      {isDark ? <MoonIcon /> : <SunIcon />}
      {!compact && (
        <span>
          <span aria-hidden="true" className="text-fg-subtle">
            :
          </span>
          {isDark ? "firefly" : "dragonfly"}
        </span>
      )}
    </button>
  );
}
