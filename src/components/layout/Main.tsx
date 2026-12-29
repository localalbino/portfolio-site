import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";
import { surfaceClasses, type SurfaceBg } from "./surfaces";

export interface MainProps extends ComponentPropsWithoutRef<"main"> {
  bg?: SurfaceBg;
}

export function Main({ bg = "default", className, ...props }: MainProps) {
  return (
    <main
      className={cn(
        "flex flex-1 flex-col text-fg",
        surfaceClasses[bg],
        className,
      )}
      {...props}
    />
  );
}
