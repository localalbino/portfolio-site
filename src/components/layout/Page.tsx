import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";
import { surfaceClasses, type SurfaceBg } from "./surfaces";

export interface PageProps extends ComponentPropsWithoutRef<"div"> {
  bg?: SurfaceBg;
}

export function Page({ bg = "default", className, ...props }: PageProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-1 flex-col text-fg",
        surfaceClasses[bg],
        className,
      )}
      {...props}
    />
  );
}
