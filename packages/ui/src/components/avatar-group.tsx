/**
 * @registry
 * name="avatar-group"
 * type="ui"
 * title="AvatarGroup"
 * description="Geometric overlapping avatar stack with concentric cutout borders, theme-aware shapes, and tabular +N overflow counter."
 * dependencies=""
 * registryDependencies="forma-provider, avatar"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { Avatar } from "./avatar";

export interface AvatarGroupItem {
  id: string;
  name: string;
  fallback: string;
  src?: string;
  tone?: "default" | "accent" | "secondary" | "tertiary";
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ReadonlyArray<AvatarGroupItem>;
  max?: number;
  size?: "sm" | "md" | "lg";
  shape?: "auto" | "square" | "circle";
  spacing?: "tight" | "normal";
}

const TONE_CLASS: Record<NonNullable<AvatarGroupItem["tone"]>, string> = {
  default: "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
  accent: "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]",
  secondary: "bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)]",
  tertiary: "bg-[var(--forma-tertiary)] text-[var(--forma-tertiary-fg)]",
};

const SIZE_CLASS: Record<"sm" | "md" | "lg", string> = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-xs",
  lg: "h-12 w-12 text-sm",
};

export function AvatarGroup({
  items,
  max = 4,
  size = "md",
  shape = "auto",
  spacing = "normal",
  className,
  ...props
}: AvatarGroupProps) {
  const { theme } = useForma();
  const visible = items.slice(0, Math.max(1, max));
  const hidden = items.slice(visible.length);
  const overflowCount = hidden.length;

  const resolvedShape =
    shape === "auto"
      ? theme === "bauhaus" || theme === "poster"
        ? "circle"
        : "square"
      : shape;

  const overlapClass = spacing === "tight" ? "-ml-3" : "-ml-2";
  const roundedClass =
    resolvedShape === "circle" ? "rounded-full" : "rounded-[var(--forma-radius)]";

  return (
    <div
      role="group"
      aria-label={`${items.length} ${items.length === 1 ? "member" : "members"}`}
      className={cn("inline-flex max-w-full flex-nowrap items-center", className)}
      {...props}
    >
      {visible.map((item, idx) => {
        const toneKey =
          item.tone ??
          (theme === "bauhaus"
            ? (["accent", "secondary", "tertiary"][idx % 3] as AvatarGroupItem["tone"])
            : "default");
        return (
          <div
            key={item.id}
            title={item.name}
            className={cn(
              "relative shrink-0 transition-transform duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] hover:z-20",
              idx > 0 && overlapClass,
              roundedClass,
            )}
            style={{ zIndex: idx + 1 }}
          >
            <Avatar
              src={item.src}
              alt={item.name}
              fallback={theme === "tui" ? `[${item.fallback.slice(0, 2)}]` : item.fallback}
              size={size}
              shape={resolvedShape}
              className={cn(
                "ring-2 ring-[var(--forma-surface)]",
                TONE_CLASS[toneKey ?? "default"],
                theme === "brutal" &&
                  "border-[3px] border-[var(--forma-border)] shadow-[2px_2px_0px_#000000]",
                theme === "bauhaus" && "border-2 border-[var(--forma-border)]",
                theme === "tui" && "border border-[var(--forma-border)] bg-[var(--forma-bg)] text-[var(--forma-accent)]",
                theme === "poster" && "border-2 border-[var(--forma-border)]",
              )}
            />
          </div>
        );
      })}

      {overflowCount > 0 ? (
        <span
          title={hidden.map((h) => h.name).join(", ")}
          aria-label={`${overflowCount} more members`}
          className={cn(
            "forma-mono forma-tabular relative inline-flex shrink-0 items-center justify-center font-bold ring-2 ring-[var(--forma-surface)]",
            SIZE_CLASS[size],
            overlapClass,
            roundedClass,
            theme === "swiss" &&
              "border border-[var(--forma-border)] bg-[var(--forma-fg)] text-[var(--forma-bg)]",
            theme === "bauhaus" &&
              "border-2 border-[var(--forma-border)] bg-[var(--forma-fg)] text-[var(--forma-bg)]",
            theme === "brutal" &&
              "border-[3px] border-[var(--forma-border)] bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] shadow-[2px_2px_0px_#000000]",
            theme === "tui" &&
              "border border-[var(--forma-accent)] bg-[var(--forma-bg)] text-[var(--forma-accent)]",
            theme === "poster" &&
              "border-2 border-[var(--forma-border)] bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] -rotate-3",
          )}
          style={{ zIndex: visible.length + 1 }}
        >
          {theme === "tui" ? `[+${overflowCount}]` : `+${overflowCount}`}
        </span>
      ) : null}
    </div>
  );
}
