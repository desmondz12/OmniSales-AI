import * as React from "react";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";

interface KairoziLogoProps {
  /**
   * "full" renders the horizontal K mark + Kairozi wordmark lockup.
   * "icon" renders the standalone K brand mark.
   */
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  full: {
    sm: "h-6 w-auto",
    md: "h-7 w-auto",
    lg: "h-9 w-auto",
  },
  icon: {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  },
} as const;

export function KairoziLogo({
  variant = "full",
  size = "md",
  className,
}: KairoziLogoProps) {
  const src =
    variant === "full"
      ? "/brand/kairozi-logo.png"
      : "/brand/kairozi-icon.png";

  return (
    <img
      src={src}
      alt={APP_NAME}
      className={cn(
        "inline-block shrink-0 select-none object-contain",
        SIZE_MAP[variant][size],
        className
      )}
    />
  );
}
