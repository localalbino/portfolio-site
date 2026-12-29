import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";
import {
  containerWidthClasses,
  spacingClasses,
  type ContainerWidth,
  type StackSpacing,
} from "./surfaces";

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  as?: "div" | "article" | "aside" | "nav";
  width?: ContainerWidth;
  spacing?: StackSpacing;
}

export function Container({
  as: Tag = "div",
  width = "default",
  spacing = "none",
  className,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-6",
        containerWidthClasses[width],
        spacingClasses[spacing],
        className,
      )}
      {...props}
    />
  );
}
