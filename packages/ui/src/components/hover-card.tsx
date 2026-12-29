/**
 * @registry
 * name="hover-card"
 * type="ui"
 * title="HoverCard"
 * description="Technical specification preview surface triggered on hover/focus, built on @base-ui/react/preview-card."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { cn } from "../lib/cn";

export const HoverCard = BasePreviewCard.Root;
export const HoverCardTrigger = BasePreviewCard.Trigger;

export interface HoverCardContentProps
  extends React.ComponentPropsWithoutRef<typeof BasePreviewCard.Popup> {
  sideOffset?: number;
  code?: string;
}

export function HoverCardContent({
  className,
  sideOffset = 8,
  code,
  children,
  ...props
}: HoverCardContentProps) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner sideOffset={sideOffset} className="z-50">
        <BasePreviewCard.Popup
          className={cn(
            "forma-frame w-80 bg-[var(--forma-surface)] p-4 text-sm text-[var(--forma-fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
            className,
          )}
          {...props}
        >
          {code ? (
            <div className="forma-mono mb-2 border-b border-[var(--forma-border-subtle)] pb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-accent)]">
              {code}
            </div>
          ) : null}
          {children}
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}
