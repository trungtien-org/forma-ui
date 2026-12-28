/**
 * @registry
 * name="icon-button"
 * type="ui"
 * title="IconButton"
 * description="Square geometric icon-only action control with accessible label."
 * dependencies="class-variance-authority"
 * registryDependencies="button"
 */
import * as React from "react";
import { Button, type ButtonProps } from "./button";
import { cn } from "../lib/cn";

export interface IconButtonProps extends Omit<ButtonProps, "size"> {
  label: string;
  size?: "sm" | "md" | "lg";
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, size = "md", className, ...props }, ref) => {
    const dims =
      size === "sm"
        ? "h-8 w-8"
        : size === "lg"
          ? "h-12 w-12"
          : "h-[var(--forma-control-h)] w-[var(--forma-control-h)]";

    return (
      <Button
        ref={ref}
        size="icon"
        aria-label={label}
        title={label}
        className={cn(dims, className)}
        {...props}
      />
    );
  },
);
IconButton.displayName = "IconButton";
