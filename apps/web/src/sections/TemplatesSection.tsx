import * as React from "react";
import {
  Badge,
  SegmentedControl,
  TemplateAgencyPortfolio,
  TemplateFinancialTui,
  TemplateOpsSplitFlap,
  TemplateTuiPortfolio,
} from "@trungtien-org/forma-ui";
import { COPY, type Locale } from "../i18n";

type TemplateId = "agency" | "ops" | "tui" | "portfolio";

export function TemplatesSection({
  locale,
  initialTemplate,
}: {
  locale: Locale;
  initialTemplate?: TemplateId;
}) {
  const t = COPY[locale];
  const [active, setActive] = React.useState<TemplateId>(initialTemplate ?? "agency");

  React.useEffect(() => {
    if (initialTemplate) setActive(initialTemplate);
  }, [initialTemplate]);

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
    {
      id: "portfolio",
      label: "04 · Terminal Developer Portfolio",
      labelVi: "04 · Portfolio Lập trình viên Terminal",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="forma-section-head border-b border-[var(--forma-border)] pb-5">
        <Badge variant="accent">4 FULL-APP BLUEPRINTS</Badge>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
          {t.templatesTitle}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
          {t.templatesSubtitle}
        </p>
      </div>

      <SegmentedControl
        ariaLabel={locale === "vi" ? "Chọn mẫu ứng dụng" : "Select blueprint template"}
        value={active}
        onValueChange={(next: TemplateId) => setActive(next)}
        options={tabs.map((tab) => ({
          value: tab.id,
          label: locale === "vi" ? tab.labelVi : tab.label,
        }))}
      />

      {active === "agency" ? (
        <TemplateAgencyPortfolio locale={locale} />
      ) : active === "ops" ? (
        <TemplateOpsSplitFlap locale={locale} />
      ) : active === "tui" ? (
        <TemplateFinancialTui locale={locale} />
      ) : (
        <TemplateTuiPortfolio locale={locale} />
      )}
    </div>
  );
}
