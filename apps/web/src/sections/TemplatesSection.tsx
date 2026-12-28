import * as React from "react";
import {
  Badge,
  Button,
  TemplateAgencyPortfolio,
  TemplateFinancialTui,
  TemplateOpsSplitFlap,
} from "forma-ui";
import { COPY, type Locale } from "../i18n";

type TemplateId = "agency" | "ops" | "tui";

export function TemplatesSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [active, setActive] = React.useState<TemplateId>("agency");

  const tabs: Array<{ id: TemplateId; label: string; labelVi: string }> = [
    {
      id: "agency",
      label: "01 · Design Agency & Exhibition",
      labelVi: "01 · Studio Thiết kế & Triển lãm",
    },
    {
      id: "ops",
      label: "02 · Realtime Split-Flap Ops Board",
      labelVi: "02 · Bảng Lật Điều hành Ops/Chuyến bay",
    },
    {
      id: "tui",
      label: "03 · Financial / DevOps TUI Terminal",
      labelVi: "03 · Terminal TUI Tài chính / DevOps",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 border-b border-[var(--forma-border)] pb-5">
        <Badge variant="accent">3 FULL-APP BLUEPRINTS</Badge>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
          {t.templatesTitle}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
          {t.templatesSubtitle}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={active === tab.id ? "primary" : "outline"}
            onClick={() => setActive(tab.id)}
          >
            {locale === "vi" ? tab.labelVi : tab.label}
          </Button>
        ))}
      </div>

      {active === "agency" ? (
        <TemplateAgencyPortfolio locale={locale} />
      ) : active === "ops" ? (
        <TemplateOpsSplitFlap locale={locale} />
      ) : (
        <TemplateFinancialTui locale={locale} />
      )}
    </div>
  );
}
