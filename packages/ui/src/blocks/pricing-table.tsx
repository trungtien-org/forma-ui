/**
 * @registry
 * name="pricing-table"
 * type="block"
 * title="PricingTable"
 * description="Three-tier razor-sharp Swiss column pricing matrix with Monthly/Annual billing toggle, featured badge, and specification list."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface PricingTier {
  id: string;
  index: string;
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  featured?: boolean;
  features: string[];
  cta: string;
}

export interface PricingTableProps extends React.HTMLAttributes<HTMLDivElement> {
  tiers?: PricingTier[];
  onSelectTier?: (tierId: string, billing: "monthly" | "annual") => void;
}

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: "open",
    index: "01",
    name: "OPEN SOURCE",
    tagline: "Core MIT library & shadcn registry",
    monthly: 0,
    annual: 0,
    features: ["5 graphic movements × Light/Dark", "53 Base UI + 48 Blocks", "48 geometric SVG icons"],
    cta: "INSTALL FREE",
  },
  {
    id: "studio",
    index: "02",
    name: "DESIGN STUDIO",
    tagline: "Multi-brand tokens & custom studios",
    monthly: 49,
    annual: 39,
    featured: true,
    features: ["Everything in Open Source", "Unlimited private MCP registries", "DIN √2 SVG & PDF print exporter", "Priority EN/VI typography audit"],
    cta: "START STUDIO →",
  },
  {
    id: "enterprise",
    index: "03",
    name: "ENTERPRISE",
    tagline: "Dedicated SLA & air-gapped registry",
    monthly: 180,
    annual: 149,
    features: ["Self-hosted Registry + MCP", "Custom movement & token packs", "WCAG AAA compliance certificate"],
    cta: "CONTACT SALES",
  },
];

export function PricingTable({
  tiers = DEFAULT_TIERS,
  onSelectTier,
  className,
  ...props
}: PricingTableProps) {
  const { playSound } = useForma();
  const [billing, setBilling] = React.useState<"monthly" | "annual">("annual");
  const [picked, setPicked] = React.useState<string | null>(null);

  return (
    <div className={cn("flex flex-col gap-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--forma-border)] pb-3">
        <div className="forma-mono text-xs font-bold uppercase tracking-[0.12em]">
          LICENSING MATRIX · TRANSPARENT GRID
        </div>
        <div className="inline-flex border border-[var(--forma-border)] divide-x divide-[var(--forma-border)]">
          {(["monthly", "annual"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setBilling(b);
              }}
              className={cn(
                "forma-mono cursor-pointer px-3 py-1 text-[10px] font-bold uppercase",
                billing === b
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-fg)]",
              )}
            >
              {b === "annual" ? "ANNUAL (-20%)" : "MONTHLY"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((tier) => {
          const price = billing === "annual" ? tier.annual : tier.monthly;
          const isPicked = picked === tier.id;
          return (
            <div
              key={tier.id}
              className={cn(
                "forma-frame flex flex-col justify-between p-5 bg-[var(--forma-surface)]",
                tier.featured && "ring-2 ring-[var(--forma-accent)]",
              )}
            >
              <div className="flex flex-col gap-3">
                <div className="forma-mono flex items-center justify-between text-[10px] font-bold">
                  <span className="text-[var(--forma-muted)]">TIER {tier.index}</span>
                  {tier.featured ? (
                    <span className="bg-[var(--forma-accent)] px-1.5 py-0.5 text-[var(--forma-accent-fg)]">
                      RECOMMENDED
                    </span>
                  ) : null}
                </div>
                <div>
                  <h3 className="forma-display text-xl font-bold text-[var(--forma-fg)]">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-[var(--forma-muted)]">{tier.tagline}</p>
                </div>
                <div className="forma-mono forma-tabular flex items-baseline gap-1 border-y border-[var(--forma-border-subtle)] py-3">
                  <span className="text-3xl font-bold text-[var(--forma-fg)]">
                    ${price}
                  </span>
                  <span className="text-[11px] text-[var(--forma-muted)]">
                    / MO{billing === "annual" && price > 0 ? " · BILLED YEARLY" : ""}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5 text-xs text-[var(--forma-fg)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="forma-mono text-[var(--forma-accent)] font-bold">
                        ■
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound("confirm");
                  setPicked(tier.id);
                  onSelectTier?.(tier.id, billing);
                }}
                className={cn(
                  "forma-interactive forma-mono mt-5 w-full py-2.5 text-xs font-bold uppercase",
                  tier.featured
                    ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                    : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
                )}
              >
                {isPicked ? "SELECTED ✓" : tier.cta}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
