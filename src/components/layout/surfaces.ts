export const surfaceClasses = {
  default: "bg-surface",
  dark: "bg-surface-dark",
  light: "bg-surface-float",
  alt: "bg-surface-alt",
  transparent: "bg-transparent",
} as const;

export type SurfaceBg = keyof typeof surfaceClasses;

export const containerWidthClasses = {
  narrow: "max-w-[68ch]",
  default: "max-w-[82ch]",
  wide: "max-w-[104ch]",
  full: "max-w-none",
} as const;

export type ContainerWidth = keyof typeof containerWidthClasses;

export const paddingClasses = {
  none: "py-0",
  sm: "py-6 sm:py-8",
  md: "py-10 sm:py-12",
  lg: "py-12 sm:py-16",
  xl: "py-16 sm:py-24",
} as const;

export type SectionPadding = keyof typeof paddingClasses;

export const spacingClasses = {
  none: "",
  sm: "space-y-3",
  md: "space-y-4",
  lg: "space-y-6",
  xl: "space-y-8",
} as const;

export type StackSpacing = keyof typeof spacingClasses;
