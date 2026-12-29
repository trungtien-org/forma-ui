/**
 * @registry
 * name="marketing-showcase"
 * type="block"
 * title="MarketingShowcase"
 * description="Kunsthalle exhibition-inspired asymmetric Bento showcase grid with oversized Swiss display numerals and architectural callouts."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface MarketingShowcaseProps
  extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  headline?: string;
}

export function MarketingShowcase({
  eyebrow = "KUNSTHALLE SPEC · EXHIBITION BENTO",
  headline = "One Typographic System. Five Movements.",
  className,
  ...props
}: MarketingShowcaseProps) {
  return (
    <div
      className={cn("grid grid-cols-1 md:grid-cols-12 gap-4", className)}
      {...props}
    >
      <div className="forma-frame md:col-span-7 flex flex-col justify-between gap-5 bg-[var(--forma-fg)] p-6 text-[var(--forma-bg)]">
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--forma-accent)]">
          {eyebrow}
        </span>
        <h3 className="forma-display text-3xl sm:text-4xl font-bold leading-[1.06]">
          {headline}
        </h3>
        <div className="forma-mono flex flex-wrap gap-2 text-[11px] uppercase opacity-80">
          <span className="border border-current/40 px-2 py-0.5">ZERO PIXEL ART</span>
          <span className="border border-current/40 px-2 py-0.5">REACT 19</span>
          <span className="border border-current/40 px-2 py-0.5">TAILWIND V4</span>
        </div>
      </div>

      <div className="forma-frame md:col-span-5 flex flex-col justify-between gap-4 bg-[var(--forma-accent)] p-6 text-[var(--forma-accent-fg)]">
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em]">
          INDEX 01 · COVERAGE
        </span>
        <div className="forma-display forma-tabular text-6xl font-bold leading-none">
          104
        </div>
        <p className="text-xs font-medium leading-relaxed">
          Registry items compiled with deterministic JSON schemas, stdio MCP server, and 100% live interactive web showcase.
        </p>
      </div>

      <div className="forma-frame md:col-span-4 flex flex-col gap-2 bg-[var(--forma-surface)] p-5">
        <span className="forma-mono text-[11px] font-bold text-[var(--forma-accent)]">
          02 · PROPORTION
        </span>
        <div className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
          1 : 1.414 DIN √2
        </div>
        <p className="text-xs text-[var(--forma-muted)]">
          Müller-Brockmann 12-column exposed raster with 4px vertical rhythm.
        </p>
      </div>

      <div className="forma-frame md:col-span-4 flex flex-col gap-2 bg-[var(--forma-surface-alt)] p-5">
        <span className="forma-mono text-[11px] font-bold text-[var(--forma-accent)]">
          03 · DIACRITICS
        </span>
        <div className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
          Ế · Ộ · Ữ · Đ
        </div>
        <p className="text-xs text-[var(--forma-muted)]">
          First-class English &amp; Vietnamese typography via Space Grotesk + Be Vietnam Pro.
        </p>
      </div>

      <div className="forma-frame md:col-span-4 flex flex-col gap-2 bg-[var(--forma-surface)] p-5">
        <span className="forma-mono text-[11px] font-bold text-[var(--forma-accent)]">
          04 · MECHANICS
        </span>
        <div className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
          58.5s + 1.5s
        </div>
        <p className="text-xs text-[var(--forma-muted)]">
          Authentic Hans Hilfiker SBB railway clock &amp; Solari hinged split-flap drums.
        </p>
      </div>
    </div>
  );
}
