/**
 * @registry
 * name="template-agency-portfolio"
 * type="block"
 * title="TemplateAgencyPortfolio"
 * description="Full-app Swiss/Bauhaus Design Agency & Exhibition Portfolio template with interactive archive filtering, kinetic headline, Bauhaus triad metrics, and live studio clock."
 * dependencies=""
 * registryDependencies="forma-provider, kinetic-headline, bauhaus-badge-matrix, editorial-poster-card, swiss-railway-clock, badge, button"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { KineticHeadline } from "./kinetic-headline";
import { BauhausBadgeMatrix } from "./bauhaus-badge-matrix";
import { EditorialPosterCard } from "./editorial-poster-card";
import { SwissRailwayClock } from "./swiss-railway-clock";
import { Badge } from "../components/badge";
import { Button } from "../components/button";

interface ExhibitionWork {
  id: string;
  issue: string;
  category: "IDENTITY" | "EDITORIAL" | "KINETIC";
  title: string;
  titleVi: string;
  subtitle: string;
  subtitleVi: string;
  date: string;
  location: string;
  accentColor: string;
}

const WORKS: ExhibitionWork[] = [
  {
    id: "w1",
    issue: "01",
    category: "IDENTITY",
    title: "Kunsthalle Zürich — Wayfinding Grid",
    titleVi: "Kunsthalle Zürich — Hệ thống Chỉ dẫn",
    subtitle: "Modular DIN signage and bilingual exhibition catalog built on a strict 12-column baseline.",
    subtitleVi: "Hệ thống biển báo DIN mô-đun và ấn phẩm triển lãm song ngữ theo lưới 12 cột.",
    date: "OCT 2026",
    location: "ZÜRICH",
    accentColor: "#e1251b",
  },
  {
    id: "w2",
    issue: "02",
    category: "KINETIC",
    title: "SBB Transit — Acoustic Flap Telemetry",
    titleVi: "SBB Transit — Bảng Lật Cơ Khí",
    subtitle: "Real-time departure choreography combining Solari split-flap drums with synchronized station time.",
    subtitleVi: "Điều phối bảng giờ khởi hành thời gian thực kết hợp cơ chế bảng lật và đồng hồ SBB.",
    date: "NOV 2026",
    location: "BASEL",
    accentColor: "#1d4ed8",
  },
  {
    id: "w3",
    issue: "03",
    category: "EDITORIAL",
    title: "Saigon Type Foundry — Diacritic Atlas",
    titleVi: "Saigon Type Foundry — Bản đồ Dấu Tiếng Việt",
    subtitle: "Grotesque specimen showcasing high-density stacked Vietnamese diacritics at poster and micro scale.",
    subtitleVi: "Bộ mẫu chữ grotesque tôn vinh dấu tiếng Việt sắc nét ở cả cỡ áp-phích lẫn bảng TUI.",
    date: "DEC 2026",
    location: "TP.HCM",
    accentColor: "#f2c200",
  },
];

export interface TemplateAgencyPortfolioProps {
  locale?: "en" | "vi";
  className?: string;
}

export function TemplateAgencyPortfolio({
  locale = "en",
  className,
}: TemplateAgencyPortfolioProps) {
  const [filter, setFilter] = React.useState<"ALL" | ExhibitionWork["category"]>("ALL");
  const [selectedId, setSelectedId] = React.useState<string>("w1");

  const visible =
    filter === "ALL" ? WORKS : WORKS.filter((w) => w.category === filter);
  const selected = WORKS.find((w) => w.id === selectedId) ?? WORKS[0];

  return (
    <div className={cn("forma-frame bg-[var(--forma-bg)] p-5 sm:p-8 flex flex-col gap-8", className)}>
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-[var(--forma-border)] pb-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">ATELIER FORMA</Badge>
            <Badge variant="outline">ZÜRICH · DESSAU · SAIGON</Badge>
          </div>
          <KineticHeadline
            as="h2"
            effect="shear"
            accentWordIndex={1}
            text={
              locale === "vi"
                ? "Thiết kế Hệ thống Hình học & Chữ động"
                : "Constructing Mathematical Typography Systems"
            }
            className="text-3xl sm:text-5xl"
          />
          <p className="max-w-2xl text-sm sm:text-base text-[var(--forma-muted)]">
            {locale === "vi"
              ? "Xưởng thiết kế tập trung vào nhận diện triển lãm, lưới xuất bản Thụy Sĩ và giao diện dữ liệu mật độ cao không dư thừa."
              : "Independent graphic engineering studio crafting exhibition identities, Swiss editorial grids, and zero-bloat kinetic interfaces."}
          </p>
        </div>
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <SwissRailwayClock
            size={152}
            station="STUDIO TIME"
            showTelemetry
          />
        </div>
      </header>

      <BauhausBadgeMatrix
        cells={[
          {
            id: "a",
            shape: "triangle",
            label: locale === "vi" ? "TRIỂN LÃM 2026" : "EXHIBITIONS",
            value: "18",
            caption: "Zürich · Tokyo · Saigon",
          },
          {
            id: "b",
            shape: "square",
            label: locale === "vi" ? "HỆ LƯỚI CHUẨN" : "GRID SYSTEMS",
            value: "12×DIN",
            caption: "Ratio 1 : 1.414",
          },
          {
            id: "c",
            shape: "circle",
            label: locale === "vi" ? "GIẢI THƯỞNG" : "HONORS",
            value: "09",
            caption: "Swiss Design Archive",
          },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "IDENTITY", "KINETIC", "EDITORIAL"] as const).map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={filter === cat ? "primary" : "outline"}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
        <span className="forma-mono text-xs text-[var(--forma-muted)]">
          {locale === "vi" ? "ĐANG CHỌN:" : "ACTIVE SPECIMEN:"}{" "}
          <strong className="text-[var(--forma-fg)]">{selected.issue}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {visible.map((work) => (
          <EditorialPosterCard
            key={work.id}
            issue={work.issue}
            category={work.category}
            title={locale === "vi" ? work.titleVi : work.title}
            subtitle={locale === "vi" ? work.subtitleVi : work.subtitle}
            date={work.date}
            location={work.location}
            accentColor={work.accentColor}
            actionLabel={
              selected.id === work.id
                ? locale === "vi"
                  ? "ĐANG XEM MẪU ✓"
                  : "SELECTED ✓"
                : locale === "vi"
                  ? "XEM CHI TIẾT →"
                  : "SELECT SPECIMEN →"
            }
            onAction={() => setSelectedId(work.id)}
          />
        ))}
      </div>
    </div>
  );
}
