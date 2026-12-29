import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";
import { Container } from "./Container";
import {
  paddingClasses,
  surfaceClasses,
  type ContainerWidth,
  type SectionPadding,
  type StackSpacing,
  type SurfaceBg,
} from "./surfaces";

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  bg?: SurfaceBg;
  width?: ContainerWidth;
  padding?: SectionPadding;
  spacing?: StackSpacing;
  grow?: boolean;
  bordered?: boolean;
  containerClassName?: string;
}

export function Section({
  bg = "default",
  width = "default",
  padding = "md",
  spacing = "lg",
  grow = false,
  bordered = false,
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "w-full text-fg",
        surfaceClasses[bg],
        grow && "flex-1",
        bordered && "border-t border-surface-visual",
        className,
      )}
      {...props}
    >
      <Container
        width={width}
        spacing={spacing}
        className={cn(paddingClasses[padding], containerClassName)}
      >
        {children}
      </Container>
    </section>
  );
}
