/**
 * @registry
 * name="accordion"
 * type="ui"
 * title="Accordion"
 * description="Indexed architectural accordion built on @base-ui/react/accordion."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { cn } from "../lib/cn";

export function Accordion({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Root>) {
  return (
    <BaseAccordion.Root
      className={cn("forma-frame divide-y divide-[var(--forma-border-subtle)]", className)}
      {...props}
    />
  );
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Item>) {
  return <BaseAccordion.Item className={cn("w-full", className)} {...props} />;
}

export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof BaseAccordion.Trigger> {
  index?: string;
}

export function AccordionTrigger({
  className,
  index,
  children,
  ...props
}: AccordionTriggerProps) {
  return (
    <BaseAccordion.Header>
      <BaseAccordion.Trigger
        className={cn(
          "group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)] transition-colors",
          className,
        )}
        {...props}
      >
        <span className="flex items-center gap-3 min-w-0">
          {index ? (
            <span className="forma-mono text-xs font-bold text-[var(--forma-accent)] shrink-0">
              {index}
            </span>
          ) : null}
          <span className="forma-display">{children}</span>
        </span>
        <span className="forma-mono text-sm font-bold text-[var(--forma-muted)] transition-transform duration-150 group-data-[panel-open]:rotate-45">
          +
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export function AccordionContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Panel>) {
  return (
    <BaseAccordion.Panel
      className={cn(
        "px-4 pb-4 pt-1 text-sm text-[var(--forma-muted)] leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}
