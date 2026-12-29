/**
 * @registry
 * name="alert-dialog"
 * type="ui"
 * title="AlertDialog"
 * description="High-contrast confirmation dialog built on @base-ui/react/alert-dialog."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, button"
 */
import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { cn } from "../lib/cn";
import { buttonVariants } from "./button";

export const AlertDialog = BaseAlertDialog.Root;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;

export interface AlertDialogContentProps
  extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Popup> {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  danger?: boolean;
}

export function AlertDialogContent({
  className,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  danger = true,
  children,
  ...props
}: AlertDialogContentProps) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/65" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <BaseAlertDialog.Popup
          className={cn(
            "pointer-events-auto forma-frame w-[min(92vw,460px)] bg-[var(--forma-surface)] p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
            className,
          )}
          {...props}
        >
          <div className="flex flex-col gap-2">
            <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-danger)]">
              CONFIRMATION REQUIRED
            </span>
            <BaseAlertDialog.Title className="forma-display text-lg font-bold text-[var(--forma-fg)]">
              {title}
            </BaseAlertDialog.Title>
            {description ? (
              <BaseAlertDialog.Description className="text-sm text-[var(--forma-muted)]">
                {description}
              </BaseAlertDialog.Description>
            ) : null}
            {children}
          </div>
          <div className="mt-5 flex items-center justify-end gap-2 border-t border-[var(--forma-border-subtle)] pt-4">
            <BaseAlertDialog.Close
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {cancelLabel}
            </BaseAlertDialog.Close>
            <BaseAlertDialog.Close
              onClick={onConfirm}
              className={buttonVariants({
                variant: danger ? "danger" : "primary",
                size: "sm",
              })}
            >
              {confirmLabel}
            </BaseAlertDialog.Close>
          </div>
        </BaseAlertDialog.Popup>
      </div>
    </BaseAlertDialog.Portal>
  );
}
