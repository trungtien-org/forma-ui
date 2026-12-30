/**
 * @registry
 * name="inline-edit"
 * type="ui"
 * title="InlineEdit"
 * description="Zero-layout-shift inline headline and label editor with Enter save, Escape cancel, mobile 16px input safety, and polite status announcements."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface InlineEditProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string;
  defaultValue?: string;
  onSave?: (nextValue: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  label?: string;
  as?: "span" | "p" | "h2" | "h3";
  validate?: (draft: string) => string | null;
  disabled?: boolean;
  saveOnBlur?: boolean;
  showActions?: boolean;
}

export function InlineEdit({
  value: controlledValue,
  defaultValue = "",
  onSave,
  onCancel,
  placeholder = "Click to edit…",
  label,
  as: Tag = "span",
  validate,
  disabled = false,
  saveOnBlur = false,
  showActions = false,
  className,
  ...props
}: InlineEditProps) {
  const { theme, playSound } = useForma();
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const current = controlledValue ?? uncontrolled;

  const [isEditing, setIsEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(current);
  const [error, setError] = React.useState<string | null>(null);
  const [announcement, setAnnouncement] = React.useState("");

  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const errorId = React.useId();

  React.useEffect(() => {
    if (!isEditing) {
      setDraft(current);
      setError(null);
    }
  }, [current, isEditing]);

  React.useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const startEdit = () => {
    if (disabled) return;
    playSound("keyClick");
    setDraft(current);
    setError(null);
    setIsEditing(true);
  };

  const commitSave = () => {
    const trimmed = draft.trim();
    const validationError = validate?.(trimmed) ?? null;
    if (validationError) {
      setError(validationError);
      return;
    }
    if (controlledValue === undefined) setUncontrolled(trimmed);
    setError(null);
    setIsEditing(false);
    playSound("confirm");
    onSave?.(trimmed);
    setAnnouncement(`Saved ${label ?? "value"}`);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const cancelEdit = () => {
    setDraft(current);
    setError(null);
    setIsEditing(false);
    onCancel?.();
    setAnnouncement(`Cancelled editing ${label ?? "value"}`);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const typographyClass =
    Tag === "h2"
      ? "forma-display text-xl sm:text-2xl font-bold leading-tight"
      : Tag === "h3"
        ? "forma-display text-base sm:text-lg font-bold leading-snug"
        : Tag === "p"
          ? "text-base sm:text-sm leading-normal"
          : "forma-mono text-base sm:text-sm font-semibold leading-normal";

  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)} {...props}>
      {isEditing ? (
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <div
            className={cn(
              "flex min-w-0 flex-1 items-center gap-1.5 rounded-[var(--forma-radius)] px-1.5 py-0.5",
              theme === "swiss" &&
                "border border-[var(--forma-accent)] bg-[var(--forma-surface)]",
              theme === "bauhaus" &&
                "border-2 border-[var(--forma-secondary)] bg-[var(--forma-surface)]",
              theme === "brutal" &&
                "border-[3px] border-[var(--forma-border)] bg-[var(--forma-surface-alt)] shadow-[3px_3px_0px_#000000]",
              theme === "tui" &&
                "border border-[var(--forma-accent)] bg-[var(--forma-bg)] text-[var(--forma-accent)]",
              theme === "poster" &&
                "border-b-2 border-b-[var(--forma-secondary)] bg-[var(--forma-surface)]",
              error && "border-[var(--forma-danger)]",
            )}
          >
            {theme === "tui" ? (
              <span aria-hidden="true" className="forma-mono text-xs font-bold">
                &gt;
              </span>
            ) : null}
            <input
              ref={inputRef}
              type="text"
              value={draft}
              placeholder={placeholder}
              aria-label={label ?? "Edit value"}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(null);
              }}
              onBlur={() => {
                if (saveOnBlur && !showActions) {
                  commitSave();
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitSave();
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  cancelEdit();
                }
              }}
              className={cn(
                "min-w-0 flex-1 bg-transparent text-[var(--forma-fg)] focus-visible:outline-2 focus-visible:outline-[var(--forma-focus-ring)] focus-visible:outline-offset-2",
                typographyClass,
                theme === "tui" && "text-[var(--forma-accent)]",
              )}
            />
          </div>
          {showActions ? (
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={commitSave}
                className="forma-touch-target forma-mono cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-accent-fg)]"
              >
                {theme === "tui" ? "[↵]" : "SAVE"}
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="forma-touch-target forma-mono cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
              >
                {theme === "tui" ? "[ESC]" : "CANCEL"}
              </button>
            </div>
          ) : theme === "tui" ? (
            <span className="forma-mono text-[10px] text-[var(--forma-muted)]">
              [↵] [ESC]
            </span>
          ) : null}
        </div>
      ) : (
        <Tag className="min-w-0 m-0">
          <button
            ref={triggerRef}
            type="button"
            disabled={disabled}
            onClick={startEdit}
            aria-label={`Edit ${label ?? (current || placeholder)}`}
            className={cn(
              "forma-touch-target group inline-flex max-w-full cursor-pointer items-center gap-2 border-b border-dashed border-[var(--forma-border-subtle)] px-1.5 py-0.5 text-left text-[var(--forma-fg)] transition-[border-color,color] duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] hover:border-[var(--forma-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)] disabled:cursor-not-allowed disabled:opacity-50",
              typographyClass,
              !current && "text-[var(--forma-muted)]",
            )}
          >
            <span className="truncate">{current || placeholder}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              aria-hidden="true"
              className="shrink-0 opacity-45 transition-opacity group-hover:opacity-100"
            >
              <path d="M11.5 2.5l2 2L5 13H3v-2l8.5-8.5z" />
            </svg>
          </button>
        </Tag>
      )}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="forma-mono min-h-4 text-[11px] font-semibold text-[var(--forma-danger)]"
        >
          {error}
        </p>
      ) : (
        <span aria-hidden="true" className="min-h-4 text-[11px]" />
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
