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

export interface HeaderProps extends ComponentPropsWithoutRef<"header"> {
  bg?: SurfaceBg;
  width?: ContainerWidth;
  padding?: SectionPadding;
  spacing?: StackSpacing;
  bordered?: boolean;
  sticky?: boolean;
  containerClassName?: string;
}

export function Header({
  bg = "default",
  width = "default",
  padding = "lg",
  spacing = "md",
  bordered = false,
  sticky = false,
  containerClassName,
  className,
  children,
  ...props
}: HeaderProps) {
  return (
    <header
      className={cn(
        "w-full text-fg",
        surfaceClasses[bg],
        bordered && "border-b border-surface-visual",
        sticky && "sticky top-0 z-10",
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
    </header>
  );
}
