/**
 * @registry
 * name="otp-input"
 * type="ui"
 * title="OtpInput"
 * description="Six-cell aligned tabular verification code input with auto-advance, paste distribution, and backspace navigation."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface OtpInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  separatorAfter?: number;
}

export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  separatorAfter = 3,
  className,
  ...props
}: OtpInputProps) {
  const { playSound } = useForma();
  const [internal, setInternal] = React.useState(defaultValue.slice(0, length));
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);
  const code = value !== undefined ? value.slice(0, length) : internal;

  const commit = (next: string) => {
    const clean = next.replace(/[^0-9A-Za-z]/g, "").toUpperCase().slice(0, length);
    if (value === undefined) setInternal(clean);
    onChange?.(clean);
    if (clean.length === length) {
      playSound("confirm");
      onComplete?.(clean);
    }
  };

  const chars = Array.from({ length }, (_, i) => code[i] ?? "");

  return (
    <div
      role="group"
      aria-label="Verification code"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    >
      {chars.map((ch, idx) => (
        <React.Fragment key={idx}>
          <input
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            aria-label={`Digit ${idx + 1}`}
            value={ch}
            onChange={(e) => {
              const typed = e.target.value.slice(-1);
              playSound("keyClick");
              const nextChars = [...chars];
              nextChars[idx] = typed;
              commit(nextChars.join(""));
              if (typed && idx < length - 1) {
                refs.current[idx + 1]?.focus();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !ch && idx > 0) {
                refs.current[idx - 1]?.focus();
              } else if (e.key === "ArrowLeft" && idx > 0) {
                refs.current[idx - 1]?.focus();
              } else if (e.key === "ArrowRight" && idx < length - 1) {
                refs.current[idx + 1]?.focus();
              }
            }}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = e.clipboardData.getData("text");
              commit(pasted);
              const focusIdx = Math.min(pasted.length, length - 1);
              refs.current[focusIdx]?.focus();
            }}
            className={cn(
              "forma-inset forma-mono forma-tabular h-11 w-10 bg-[var(--forma-surface)] text-center text-base font-bold text-[var(--forma-fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)] focus:border-[var(--forma-accent)] focus:ring-2 focus:ring-[var(--forma-accent)]",
              ch && "bg-[var(--forma-surface-alt)]",
            )}
          />
          {separatorAfter > 0 && idx === separatorAfter - 1 && idx < length - 1 ? (
            <span
              aria-hidden="true"
              className="forma-mono px-0.5 text-sm font-bold text-[var(--forma-muted)]"
            >
              —
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  );
}
