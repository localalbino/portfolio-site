export const toneClasses = {
  default: "text-fg",
  strong: "text-fg-strong",
  sand: "text-fg-sand",
  dim: "text-fg-dim",
  muted: "text-fg-muted",
  subtle: "text-fg-subtle",
  accent: "text-accent",
  link: "text-link",
  code: "text-code",
  keyword: "text-keyword",
  func: "text-func",
  type: "text-type",
  number: "text-number",
  string: "text-string",
  special: "text-special",
  error: "text-error",
  warning: "text-warning",
  info: "text-info",
  success: "text-success",
} as const;

export type TextTone = keyof typeof toneClasses;
