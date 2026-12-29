/**
 * @registry
 * name="sheet"
 * type="ui"
 * title="Sheet"
 * description="Architectural slide-over drawer built on @base-ui/react/dialog."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, forma-icons"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";
import { CloseIcon } from "../icons/FormaIcon";

export const Sheet = BaseDialog.Root;
export const SheetTrigger = BaseDialog.Trigger;
export const SheetClose = BaseDialog.Close;

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof BaseDialog.Popup> {
  side?: "right" | "left";
  title?: string;
  subtitle?: string;
}

export function SheetContent({
  className,
  side = "right",
  title,
  subtitle,
  children,
  ...props
}: SheetContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/55" />
      <BaseDialog.Popup
        className={cn(
          "forma-frame fixed top-0 bottom-0 z-50 flex w-[min(92vw,420px)] flex-col bg-[var(--forma-surface)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
          side === "right" ? "right-0 border-l-2" : "left-0 border-r-2",
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--forma-border)] px-5 py-4">
          <div className="flex flex-col">
            {subtitle ? (
              <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-accent)]">
                {subtitle}
              </span>
            ) : null}
            {title ? (
              <BaseDialog.Title className="forma-display text-base font-bold text-[var(--forma-fg)]">
                {title}
              </BaseDialog.Title>
            ) : null}
          </div>
          <BaseDialog.Close
            aria-label="Close"
            className="forma-interactive flex h-8 w-8 items-center justify-center bg-[var(--forma-surface-alt)]"
          >
            <CloseIcon size={15} />
          </BaseDialog.Close>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}
