/**
 * @registry
 * name="secret-field"
 * type="ui"
 * title="SecretField"
 * description="Masked cryptographic key and token field with instant reveal toggle and one-click clipboard copy."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SecretFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  copyable?: boolean;
}

export function SecretField({
  label,
  copyable = true,
  value,
  defaultValue = "frm_live_98a7c4e21b0f44d9",
  onChange,
  readOnly,
  className,
  ...props
}: SecretFieldProps) {
  const { playSound } = useForma();
  const [revealed, setRevealed] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [internal, setInternal] = React.useState(String(defaultValue));

  const current = value !== undefined ? String(value) : internal;

  const handleCopy = async () => {
    playSound("confirm");
    try {
      await navigator.clipboard?.writeText(current);
    } catch {
      // ignore in restricted environments
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label ? (
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
          {label}
        </span>
      ) : null}
      <div className="forma-inset flex h-[var(--forma-control-h)] items-stretch bg-[var(--forma-surface)]">
        <input
          type={revealed ? "text" : "password"}
          value={current}
          readOnly={readOnly}
          onChange={(e) => {
            if (value === undefined) setInternal(e.target.value);
            onChange?.(e);
          }}
          className="forma-mono min-w-0 flex-1 bg-transparent px-3 text-xs font-medium text-[var(--forma-fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
          {...props}
        />
        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            setRevealed((r) => !r);
          }}
          aria-label={revealed ? "Hide secret" : "Reveal secret"}
          className="forma-mono cursor-pointer border-l border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-fg)] hover:bg-[var(--forma-fg)] hover:text-[var(--forma-bg)]"
        >
          {revealed ? "HIDE" : "SHOW"}
        </button>
        {copyable ? (
          <button
            type="button"
            onClick={handleCopy}
            className="forma-mono cursor-pointer border-l border-[var(--forma-border)] bg-[var(--forma-fg)] px-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-bg)] hover:bg-[var(--forma-accent)] hover:text-[var(--forma-accent-fg)]"
          >
            {copied ? "COPIED ✓" : "COPY"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
