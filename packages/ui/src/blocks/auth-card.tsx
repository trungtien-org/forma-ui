/**
 * @registry
 * name="auth-card"
 * type="block"
 * title="AuthCard"
 * description="High-contrast minimalist Swiss authentication card supporting password sign-in, 6-digit OTP verification, and SSO."
 * dependencies=""
 * registryDependencies="forma-provider, otp-input"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { OtpInput } from "../components/otp-input";

export interface AuthCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  onAuthenticate?: (payload: { mode: "password" | "otp"; email: string }) => void;
}

export function AuthCard({
  title = "FORMA WORKSPACE ACCESS",
  onAuthenticate,
  className,
  ...props
}: AuthCardProps) {
  const { playSound } = useForma();
  const [authMode, setAuthMode] = React.useState<"password" | "otp">("password");
  const [email, setEmail] = React.useState("architect@forma.swiss");
  const [password, setPassword] = React.useState("swiss-grid-1958");
  const [otp, setOtp] = React.useState("482910");
  const [status, setStatus] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !email.includes("@")) {
      setStatus(null);
      setError("Enter a valid demo email address.");
      return;
    }
    if (authMode === "password" && password.trim().length < 6) {
      setStatus(null);
      setError("Demo passkey must be at least 6 characters.");
      return;
    }
    if (authMode === "otp" && otp.replace(/\s+/g, "").length < 6) {
      setStatus(null);
      setError("Enter all 6 digits of the demo OTP code.");
      return;
    }
    playSound("confirm");
    setStatus(
      authMode === "otp"
        ? `LOCAL DEMO ONLY · OTP VERIFIED FOR ${email.toUpperCase()}`
        : `LOCAL DEMO ONLY · SIMULATED SIGN-IN FOR ${email.toUpperCase()}`,
    );
    onAuthenticate?.({ mode: authMode, email });
  };

  return (
    <div
      className={cn(
        "forma-frame mx-auto w-full max-w-[420px] bg-[var(--forma-surface)]",
        className,
      )}
      {...props}
    >
      <div className="border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-5 py-4">
        <div className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--forma-accent)]">
          GATE · 01 / LOCAL DEMO (NO SERVER)
        </div>
        <h3 className="forma-display mt-1 text-xl font-bold text-[var(--forma-fg)]">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-2 border-b border-[var(--forma-border)] divide-x divide-[var(--forma-border)]">
        {(["password", "otp"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              playSound("keyClick");
              setAuthMode(m);
              setStatus(null);
            }}
            className={cn(
              "forma-mono cursor-pointer py-2 text-[11px] font-bold uppercase tracking-[0.1em]",
              authMode === m
                ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                : "bg-[var(--forma-surface)] text-[var(--forma-muted)]",
            )}
          >
            {m === "password" ? "01 · CREDENTIALS" : "02 · 6-DIGIT OTP"}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex flex-col gap-4 p-5">
        <label className="flex flex-col gap-1.5">
          <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
            WORK EMAIL
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="forma-inset forma-mono h-10 bg-[var(--forma-surface)] px-3 text-base sm:text-sm text-[var(--forma-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
          />
        </label>

        {authMode === "password" ? (
          <label className="flex flex-col gap-1.5">
            <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
              PASSKEY / PASSWORD
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              className="forma-inset forma-mono h-10 bg-[var(--forma-surface)] px-3 text-base sm:text-sm text-[var(--forma-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
            />
          </label>
        ) : (
          <div className="flex flex-col gap-1.5">
            <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
              ONE-TIME CODE
            </span>
            <OtpInput value={otp} onChange={setOtp} />
          </div>
        )}

        <button
          type="submit"
          className="forma-interactive forma-mono w-full bg-[var(--forma-accent)] py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[var(--forma-accent-fg)]"
        >
          {authMode === "otp" ? "VERIFY CODE →" : "AUTHENTICATE →"}
        </button>

        {error ? (
          <div role="alert" className="forma-mono border border-[var(--forma-danger)] bg-[var(--forma-surface-alt)] px-3 py-2 text-[11px] font-bold text-[var(--forma-danger)]">
            ! {error}
          </div>
        ) : null}

        {status ? (
          <div role="status" className="forma-mono border border-[var(--forma-success)] bg-[var(--forma-surface-alt)] px-3 py-2 text-[11px] font-bold text-[var(--forma-success)]">
            ✓ {status}
          </div>
        ) : null}
      </form>
    </div>
  );
}
