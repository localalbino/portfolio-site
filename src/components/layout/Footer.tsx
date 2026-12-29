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

export interface FooterProps extends ComponentPropsWithoutRef<"footer"> {
  bg?: SurfaceBg;
  width?: ContainerWidth;
  padding?: SectionPadding;
  spacing?: StackSpacing;
  bordered?: boolean;
  containerClassName?: string;
}

export function Footer({
  bg = "default",
  width = "default",
  padding = "sm",
  spacing = "sm",
  bordered = false,
  containerClassName,
  className,
  children,
  ...props
}: FooterProps) {
  return (
    <footer
      className={cn(
        "w-full text-fg",
        surfaceClasses[bg],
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
    </footer>
  );
}
