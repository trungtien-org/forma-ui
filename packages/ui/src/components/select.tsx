/**
 * @registry
 * name="select"
 * type="ui"
 * title="Select"
 * description="Accessible geometric dropdown select built on @base-ui/react/select."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, forma-icons"
 */
import { Select as BaseSelect } from "@base-ui/react/select";
import { cn } from "../lib/cn";
import { CheckIcon } from "../icons/FormaIcon";

export interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  "aria-label"?: string;
}

export function Select({
  value,
  defaultValue,
  onValueChange,
  options,
  placeholder = "Select…",
  className,
  disabled,
  "aria-label": ariaLabel,
}: SelectProps) {
  return (
    <BaseSelect.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange?.(next);
      }}
      disabled={disabled}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          "forma-interactive forma-inset flex w-full h-[var(--forma-control-h)] items-center justify-between gap-2 px-3 text-sm text-[var(--forma-fg)]",
          className,
        )}
      >
        <BaseSelect.Value>
          {(selected) => {
            const found = options.find((opt) => opt.value === selected);
            return found ? (
              <span className="truncate font-medium">{found.label}</span>
            ) : (
              <span className="text-[var(--forma-muted)]">{placeholder}</span>
            );
          }}
        </BaseSelect.Value>
        <BaseSelect.Icon className="forma-mono text-xs text-[var(--forma-muted)]">
          ▾
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={4} className="z-50">
          <BaseSelect.Popup className="forma-frame min-w-[var(--anchor-width)] max-h-64 overflow-y-auto bg-[var(--forma-surface)] p-1">
            {options.map((option) => (
              <BaseSelect.Item
                key={option.value}
                value={option.value}
                className="flex cursor-pointer items-center justify-between gap-3 px-2.5 py-2 text-sm text-[var(--forma-fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)] data-[highlighted]:bg-[var(--forma-accent)] data-[highlighted]:text-[var(--forma-accent-fg)]"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <BaseSelect.ItemIndicator className="w-4 shrink-0">
                    <CheckIcon size={13} strokeWidth={2.5} />
                  </BaseSelect.ItemIndicator>
                  <BaseSelect.ItemText className="truncate font-medium">
                    {option.label}
                  </BaseSelect.ItemText>
                </span>
                {option.meta ? (
                  <span className="forma-mono text-[11px] opacity-70 shrink-0">
                    {option.meta}
                  </span>
                ) : null}
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
