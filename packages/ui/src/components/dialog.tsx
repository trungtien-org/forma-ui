/**
 * @registry
 * name="dialog"
 * type="ui"
 * title="Dialog"
 * description="Accessible Swiss modal dialog built on @base-ui/react/dialog."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, forma-icons"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";
import { CloseIcon } from "../icons/FormaIcon";

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof BaseDialog.Popup> {
  title?: string;
  description?: string;
  index?: string;
}

export function DialogContent({
  className,
  title,
  description,
  index,
  children,
  ...props
}: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] transition-opacity duration-[var(--forma-dur-base)] ease-[var(--forma-ease-out)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <BaseDialog.Popup
          className={cn(
            "pointer-events-auto forma-frame w-[min(92vw,540px)] bg-[var(--forma-surface)] p-0 transition-[opacity,transform] duration-[var(--forma-dur-base)] ease-[var(--forma-ease-out)] data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[starting-style]:translate-y-1 data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.96] data-[ending-style]:duration-[var(--forma-dur-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
            className,
          )}
          {...props}
        >
          {title || index ? (
            <div className="flex items-start justify-between gap-4 border-b border-[var(--forma-border)] px-5 py-4">
              <div className="flex flex-col gap-1">
                {index ? (
                  <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-accent)]">
                    {index}
                  </span>
                ) : null}
                {title ? (
                  <BaseDialog.Title className="forma-display text-lg font-bold text-[var(--forma-fg)]">
                    {title}
                  </BaseDialog.Title>
                ) : null}
                {description ? (
                  <BaseDialog.Description className="text-sm text-[var(--forma-muted)]">
                    {description}
                  </BaseDialog.Description>
                ) : null}
              </div>
              <BaseDialog.Close
                aria-label="Close"
                className="forma-touch-target forma-interactive flex h-8 w-8 shrink-0 items-center justify-center bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]"
              >
                <CloseIcon size={15} />
              </BaseDialog.Close>
            </div>
          ) : null}
          <div className="p-5">{children}</div>
        </BaseDialog.Popup>
      </div>
    </BaseDialog.Portal>
  );
}
