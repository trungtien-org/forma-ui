/**
 * @registry
 * name="drawer"
 * type="ui"
 * title="Drawer"
 * description="Edge-anchored bottom, right, or left architectural drawer panel built on @base-ui/react/dialog."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, forma-icons"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";
import { CloseIcon } from "../icons/FormaIcon";

export const Drawer = BaseDialog.Root;
export const DrawerTrigger = BaseDialog.Trigger;
export const DrawerClose = BaseDialog.Close;

export interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof BaseDialog.Popup> {
  side?: "bottom" | "right" | "left";
  title?: string;
  code?: string;
}

export function DrawerContent({
  side = "bottom",
  title,
  code = "DRAWER",
  className,
  children,
  ...props
}: DrawerContentProps) {
  const positionClass =
    side === "bottom"
      ? "inset-x-0 bottom-0 max-h-[82vh] border-t-[var(--forma-border-width)]"
      : side === "left"
        ? "inset-y-0 left-0 w-[min(92vw,420px)] border-r-[var(--forma-border-width)]"
        : "inset-y-0 right-0 w-[min(92vw,420px)] border-l-[var(--forma-border-width)]";

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/55" />
      <BaseDialog.Popup
        className={cn(
          "fixed z-50 flex flex-col border-[var(--forma-border)] bg-[var(--forma-surface)] text-[var(--forma-fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
          positionClass,
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="forma-mono px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-[var(--forma-fg)] text-[var(--forma-bg)]">
              {code}
            </span>
            {title ? (
              <BaseDialog.Title className="forma-display text-base font-bold text-[var(--forma-fg)]">
                {title}
              </BaseDialog.Title>
            ) : null}
          </div>
          <BaseDialog.Close
            aria-label="Close drawer"
            className="forma-interactive flex h-7 w-7 items-center justify-center bg-[var(--forma-surface)]"
          >
            <CloseIcon size={14} />
          </BaseDialog.Close>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}
