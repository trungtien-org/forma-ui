import * as React from "react";

export type FormaIconCategory =
  | "grid"
  | "geometry"
  | "transit"
  | "terminal"
  | "editorial"
  | "ui";

export interface FormaIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
  title?: string;
}

interface IconDef {
  category: FormaIconCategory;
  paths: React.ReactNode;
}

function createFormaIcon(
  displayName: string,
  def: IconDef,
): React.FC<FormaIconProps> {
  const Component: React.FC<FormaIconProps> = ({
    size = 18,
    strokeWidth = 1.75,
    title,
    className,
    ...props
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={className}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {def.paths}
    </svg>
  );
  Component.displayName = displayName;
  return Component;
}

const ICON_DEFINITIONS = {
  // GRID (8)
  SwissGridIcon: {
    category: "grid",
    paths: (
      <>
        <rect x="3" y="3" width="18" height="18" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
      </>
    ),
  },
  ColumnsIcon: {
    category: "grid",
    paths: (
      <>
        <rect x="3" y="4" width="4" height="16" />
        <rect x="10" y="4" width="4" height="16" />
        <rect x="17" y="4" width="4" height="16" />
      </>
    ),
  },
  RulerIcon: {
    category: "grid",
    paths: (
      <>
        <rect x="3" y="7" width="18" height="10" />
        <line x1="7" y1="7" x2="7" y2="12" />
        <line x1="11" y1="7" x2="11" y2="14" />
        <line x1="15" y1="7" x2="15" y2="12" />
        <line x1="19" y1="7" x2="19" y2="11" />
      </>
    ),
  },
  CrosshairIcon: {
    category: "grid",
    paths: (
      <>
        <circle cx="12" cy="12" r="7" />
        <line x1="12" y1="2" x2="12" y2="7" />
        <line x1="12" y1="17" x2="12" y2="22" />
        <line x1="2" y1="12" x2="7" y2="12" />
        <line x1="17" y1="12" x2="22" y2="12" />
      </>
    ),
  },
  BaselineIcon: {
    category: "grid",
    paths: (
      <>
        <line x1="3" y1="19" x2="21" y2="19" />
        <line x1="3" y1="12" x2="21" y2="12" strokeDasharray="2 2" />
        <path d="M7 16L12 5L17 16" />
        <line x1="9" y1="12" x2="15" y2="12" />
      </>
    ),
  },
  ProportionIcon: {
    category: "grid",
    paths: (
      <>
        <rect x="3" y="4" width="18" height="16" />
        <line x1="14" y1="4" x2="14" y2="20" />
        <line x1="14" y1="11" x2="21" y2="11" />
        <line x1="18" y1="11" x2="18" y2="20" />
      </>
    ),
  },
  LayoutSplitIcon: {
    category: "grid",
    paths: (
      <>
        <rect x="3" y="3" width="18" height="18" />
        <line x1="10" y1="3" x2="10" y2="21" />
        <line x1="10" y1="12" x2="21" y2="12" />
      </>
    ),
  },
  AxisIcon: {
    category: "grid",
    paths: (
      <>
        <polyline points="4 4 4 20 20 20" />
        <polyline points="2 7 4 4 6 7" />
        <polyline points="17 18 20 20 17 22" />
        <line x1="8" y1="16" x2="17" y2="7" />
      </>
    ),
  },

  // GEOMETRY / BAUHAUS (8)
  BauhausTriadIcon: {
    category: "geometry",
    paths: (
      <>
        <polygon points="7 4 3 11 11 11" />
        <rect x="13" y="4" width="7" height="7" />
        <circle cx="12" cy="17" r="4" />
      </>
    ),
  },
  CircleMarkIcon: {
    category: "geometry",
    paths: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
      </>
    ),
  },
  SquareMarkIcon: {
    category: "geometry",
    paths: (
      <>
        <rect x="4" y="4" width="16" height="16" />
        <rect x="9" y="9" width="6" height="6" fill="currentColor" stroke="none" />
      </>
    ),
  },
  TriangleMarkIcon: {
    category: "geometry",
    paths: <polygon points="12 4 21 20 3 20" />,
  },
  DiamondIcon: {
    category: "geometry",
    paths: <polygon points="12 3 21 12 12 21 3 12" />,
  },
  QuarterArcIcon: {
    category: "geometry",
    paths: (
      <>
        <path d="M4 20A16 16 0 0 1 20 4" />
        <path d="M10 20A10 10 0 0 1 20 10" />
        <line x1="4" y1="20" x2="20" y2="20" />
        <line x1="20" y1="4" x2="20" y2="20" />
      </>
    ),
  },
  SwissCrossIcon: {
    category: "geometry",
    paths: (
      <>
        <rect x="3" y="3" width="18" height="18" />
        <path d="M12 7V17M7 12H17" strokeWidth={2.75} />
      </>
    ),
  },
  LayersIcon: {
    category: "geometry",
    paths: (
      <>
        <rect x="3" y="3" width="12" height="12" />
        <polyline points="9 15 9 21 21 21 21 9 15 9" />
      </>
    ),
  },

  // TRANSIT / KINETIC / CLOCK (8)
  SplitFlapIcon: {
    category: "transit",
    paths: (
      <>
        <rect x="3" y="4" width="8" height="16" />
        <rect x="13" y="4" width="8" height="16" />
        <line x1="3" y1="12" x2="11" y2="12" />
        <line x1="13" y1="12" x2="21" y2="12" />
      </>
    ),
  },
  RailwayClockIcon: {
    category: "transit",
    paths: (
      <>
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="12" x2="12" y2="6" />
        <line x1="12" y1="12" x2="16.5" y2="12" />
        <circle cx="12" cy="5.5" r="1.5" fill="currentColor" stroke="none" />
      </>
    ),
  },
  DepartureIcon: {
    category: "transit",
    paths: (
      <>
        <line x1="3" y1="19" x2="21" y2="19" />
        <polyline points="6 14 18 6" />
        <polyline points="12 6 18 6 18 12" />
      </>
    ),
  },
  CompassIcon: {
    category: "transit",
    paths: (
      <>
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5" />
      </>
    ),
  },
  PulseWaveIcon: {
    category: "transit",
    paths: <polyline points="2 12 6 12 9 5 13 19 16 12 22 12" />,
  },
  BroadcastIcon: {
    category: "transit",
    paths: (
      <>
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <path d="M7.8 7.8a6 6 0 0 0 0 8.4" />
        <path d="M16.2 7.8a6 6 0 0 1 0 8.4" />
        <path d="M4.6 4.6a10.5 10.5 0 0 0 0 14.8" />
        <path d="M19.4 4.6a10.5 10.5 0 0 1 0 14.8" />
      </>
    ),
  },
  SpeedGaugeIcon: {
    category: "transit",
    paths: (
      <>
        <path d="M4 17a8 8 0 1 1 16 0" />
        <line x1="12" y1="17" x2="16.5" y2="10.5" />
        <line x1="3" y1="17" x2="21" y2="17" />
      </>
    ),
  },
  SyncCycleIcon: {
    category: "transit",
    paths: (
      <>
        <path d="M20 11a8 8 0 0 0-14.5-4.5" />
        <polyline points="4 3 5.5 7 9.5 6.5" />
        <path d="M4 13a8 8 0 0 0 14.5 4.5" />
        <polyline points="20 21 18.5 17 14.5 17.5" />
      </>
    ),
  },

  // TERMINAL / TUI (8)
  TerminalIcon: {
    category: "terminal",
    paths: (
      <>
        <rect x="3" y="4" width="18" height="16" />
        <polyline points="7 9 10 12 7 15" />
        <line x1="12" y1="15" x2="17" y2="15" />
      </>
    ),
  },
  CommandIcon: {
    category: "terminal",
    paths: (
      <>
        <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </>
    ),
  },
  PaneBoxIcon: {
    category: "terminal",
    paths: (
      <>
        <rect x="3" y="3" width="18" height="18" />
        <line x1="3" y1="8" x2="21" y2="8" />
        <line x1="8" y1="8" x2="8" y2="21" />
      </>
    ),
  },
  CodeBracketsIcon: {
    category: "terminal",
    paths: (
      <>
        <polyline points="8 6 3 12 8 18" />
        <polyline points="16 6 21 12 16 18" />
        <line x1="14" y1="5" x2="10" y2="19" />
      </>
    ),
  },
  KeyboardIcon: {
    category: "terminal",
    paths: (
      <>
        <rect x="2" y="5" width="20" height="14" />
        <line x1="6" y1="9" x2="6.01" y2="9" />
        <line x1="10" y1="9" x2="10.01" y2="9" />
        <line x1="14" y1="9" x2="14.01" y2="9" />
        <line x1="18" y1="9" x2="18.01" y2="9" />
        <line x1="7" y1="15" x2="17" y2="15" />
      </>
    ),
  },
  CpuChipIcon: {
    category: "terminal",
    paths: (
      <>
        <rect x="6" y="6" width="12" height="12" />
        <rect x="10" y="10" width="4" height="4" />
        <line x1="9" y1="2" x2="9" y2="6" />
        <line x1="15" y1="2" x2="15" y2="6" />
        <line x1="9" y1="18" x2="9" y2="22" />
        <line x1="15" y1="18" x2="15" y2="22" />
        <line x1="2" y1="9" x2="6" y2="9" />
        <line x1="2" y1="15" x2="6" y2="15" />
        <line x1="18" y1="9" x2="22" y2="9" />
        <line x1="18" y1="15" x2="22" y2="15" />
      </>
    ),
  },
  GitBranchIcon: {
    category: "terminal",
    paths: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <line x1="6" y1="8.5" x2="6" y2="15.5" />
        <path d="M18 8.5v2.5a4 4 0 0 1-4 4H6" />
      </>
    ),
  },
  DatabaseIcon: {
    category: "terminal",
    paths: (
      <>
        <rect x="4" y="4" width="16" height="5" />
        <rect x="4" y="9.5" width="16" height="5" />
        <rect x="4" y="15" width="16" height="5" />
      </>
    ),
  },

  // EDITORIAL / TYPOGRAPHY (8)
  TypographyIcon: {
    category: "editorial",
    paths: (
      <>
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="8" y1="20" x2="16" y2="20" />
      </>
    ),
  },
  PosterFrameIcon: {
    category: "editorial",
    paths: (
      <>
        <rect x="4" y="2" width="16" height="20" />
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="8" y1="11" x2="14" y2="11" />
        <rect x="8" y="14" width="8" height="4" />
      </>
    ),
  },
  IndexListIcon: {
    category: "editorial",
    paths: (
      <>
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <rect x="3" y="5" width="2" height="2" fill="currentColor" stroke="none" />
        <rect x="3" y="11" width="2" height="2" fill="currentColor" stroke="none" />
        <rect x="3" y="17" width="2" height="2" fill="currentColor" stroke="none" />
      </>
    ),
  },
  BookSpecimenIcon: {
    category: "editorial",
    paths: (
      <>
        <rect x="3" y="4" width="9" height="16" />
        <rect x="12" y="4" width="9" height="16" />
        <line x1="6" y1="8" x2="9" y2="8" />
        <line x1="15" y1="8" x2="18" y2="8" />
        <line x1="15" y1="12" x2="18" y2="12" />
      </>
    ),
  },
  GlobeLangIcon: {
    category: "editorial",
    paths: (
      <>
        <circle cx="12" cy="12" r="9" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
      </>
    ),
  },
  SparkKineticIcon: {
    category: "editorial",
    paths: (
      <>
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="5" y1="5" x2="19" y2="19" />
        <line x1="19" y1="5" x2="5" y2="19" />
      </>
    ),
  },
  ExportSvgIcon: {
    category: "editorial",
    paths: (
      <>
        <path d="M4 15v5h16v-5" />
        <line x1="12" y1="3" x2="12" y2="14" />
        <polyline points="8 10 12 14 16 10" />
      </>
    ),
  },
  QuoteBlockIcon: {
    category: "editorial",
    paths: (
      <>
        <rect x="3" y="6" width="7" height="7" />
        <path d="M10 13v4H6" />
        <rect x="14" y="6" width="7" height="7" />
        <path d="M21 13v4h-4" />
      </>
    ),
  },

  // UI CONTROLS (8)
  ArrowRightIcon: {
    category: "ui",
    paths: (
      <>
        <line x1="4" y1="12" x2="20" y2="12" />
        <polyline points="14 6 20 12 14 18" />
      </>
    ),
  },
  ArrowUpRightIcon: {
    category: "ui",
    paths: (
      <>
        <line x1="6" y1="18" x2="18" y2="6" />
        <polyline points="9 6 18 6 18 15" />
      </>
    ),
  },
  CheckIcon: {
    category: "ui",
    paths: <polyline points="4 12.5 9.5 18 20 6.5" />,
  },
  CloseIcon: {
    category: "ui",
    paths: (
      <>
        <line x1="5" y1="5" x2="19" y2="19" />
        <line x1="19" y1="5" x2="5" y2="19" />
      </>
    ),
  },
  SearchIcon: {
    category: "ui",
    paths: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <line x1="15.5" y1="15.5" x2="21" y2="21" />
      </>
    ),
  },
  SunIcon: {
    category: "ui",
    paths: (
      <>
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="2" y1="12" x2="5" y2="12" />
        <line x1="19" y1="12" x2="22" y2="12" />
        <line x1="4.9" y1="4.9" x2="7.1" y2="7.1" />
        <line x1="16.9" y1="16.9" x2="19.1" y2="19.1" />
        <line x1="19.1" y1="4.9" x2="16.9" y2="7.1" />
        <line x1="7.1" y1="16.9" x2="4.9" y2="19.1" />
      </>
    ),
  },
  MoonIcon: {
    category: "ui",
    paths: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" />,
  },
  VolumeIcon: {
    category: "ui",
    paths: (
      <>
        <polygon points="3 9 8 9 13 4 13 20 8 15 3 15" />
        <path d="M16.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19.5 5.5a9 9 0 0 1 0 13" />
      </>
    ),
  },
} satisfies Record<string, IconDef>;

export type FormaIconName = keyof typeof ICON_DEFINITIONS;

export const SwissGridIcon = createFormaIcon("SwissGridIcon", ICON_DEFINITIONS.SwissGridIcon);
export const ColumnsIcon = createFormaIcon("ColumnsIcon", ICON_DEFINITIONS.ColumnsIcon);
export const RulerIcon = createFormaIcon("RulerIcon", ICON_DEFINITIONS.RulerIcon);
export const CrosshairIcon = createFormaIcon("CrosshairIcon", ICON_DEFINITIONS.CrosshairIcon);
export const BaselineIcon = createFormaIcon("BaselineIcon", ICON_DEFINITIONS.BaselineIcon);
export const ProportionIcon = createFormaIcon("ProportionIcon", ICON_DEFINITIONS.ProportionIcon);
export const LayoutSplitIcon = createFormaIcon("LayoutSplitIcon", ICON_DEFINITIONS.LayoutSplitIcon);
export const AxisIcon = createFormaIcon("AxisIcon", ICON_DEFINITIONS.AxisIcon);
export const BauhausTriadIcon = createFormaIcon("BauhausTriadIcon", ICON_DEFINITIONS.BauhausTriadIcon);
export const CircleMarkIcon = createFormaIcon("CircleMarkIcon", ICON_DEFINITIONS.CircleMarkIcon);
export const SquareMarkIcon = createFormaIcon("SquareMarkIcon", ICON_DEFINITIONS.SquareMarkIcon);
export const TriangleMarkIcon = createFormaIcon("TriangleMarkIcon", ICON_DEFINITIONS.TriangleMarkIcon);
export const DiamondIcon = createFormaIcon("DiamondIcon", ICON_DEFINITIONS.DiamondIcon);
export const QuarterArcIcon = createFormaIcon("QuarterArcIcon", ICON_DEFINITIONS.QuarterArcIcon);
export const SwissCrossIcon = createFormaIcon("SwissCrossIcon", ICON_DEFINITIONS.SwissCrossIcon);
export const LayersIcon = createFormaIcon("LayersIcon", ICON_DEFINITIONS.LayersIcon);
export const SplitFlapIcon = createFormaIcon("SplitFlapIcon", ICON_DEFINITIONS.SplitFlapIcon);
export const RailwayClockIcon = createFormaIcon("RailwayClockIcon", ICON_DEFINITIONS.RailwayClockIcon);
export const DepartureIcon = createFormaIcon("DepartureIcon", ICON_DEFINITIONS.DepartureIcon);
export const CompassIcon = createFormaIcon("CompassIcon", ICON_DEFINITIONS.CompassIcon);
export const PulseWaveIcon = createFormaIcon("PulseWaveIcon", ICON_DEFINITIONS.PulseWaveIcon);
export const BroadcastIcon = createFormaIcon("BroadcastIcon", ICON_DEFINITIONS.BroadcastIcon);
export const SpeedGaugeIcon = createFormaIcon("SpeedGaugeIcon", ICON_DEFINITIONS.SpeedGaugeIcon);
export const SyncCycleIcon = createFormaIcon("SyncCycleIcon", ICON_DEFINITIONS.SyncCycleIcon);
export const TerminalIcon = createFormaIcon("TerminalIcon", ICON_DEFINITIONS.TerminalIcon);
export const CommandIcon = createFormaIcon("CommandIcon", ICON_DEFINITIONS.CommandIcon);
export const PaneBoxIcon = createFormaIcon("PaneBoxIcon", ICON_DEFINITIONS.PaneBoxIcon);
export const CodeBracketsIcon = createFormaIcon("CodeBracketsIcon", ICON_DEFINITIONS.CodeBracketsIcon);
export const KeyboardIcon = createFormaIcon("KeyboardIcon", ICON_DEFINITIONS.KeyboardIcon);
export const CpuChipIcon = createFormaIcon("CpuChipIcon", ICON_DEFINITIONS.CpuChipIcon);
export const GitBranchIcon = createFormaIcon("GitBranchIcon", ICON_DEFINITIONS.GitBranchIcon);
export const DatabaseIcon = createFormaIcon("DatabaseIcon", ICON_DEFINITIONS.DatabaseIcon);
export const TypographyIcon = createFormaIcon("TypographyIcon", ICON_DEFINITIONS.TypographyIcon);
export const PosterFrameIcon = createFormaIcon("PosterFrameIcon", ICON_DEFINITIONS.PosterFrameIcon);
export const IndexListIcon = createFormaIcon("IndexListIcon", ICON_DEFINITIONS.IndexListIcon);
export const BookSpecimenIcon = createFormaIcon("BookSpecimenIcon", ICON_DEFINITIONS.BookSpecimenIcon);
export const GlobeLangIcon = createFormaIcon("GlobeLangIcon", ICON_DEFINITIONS.GlobeLangIcon);
export const SparkKineticIcon = createFormaIcon("SparkKineticIcon", ICON_DEFINITIONS.SparkKineticIcon);
export const ExportSvgIcon = createFormaIcon("ExportSvgIcon", ICON_DEFINITIONS.ExportSvgIcon);
export const QuoteBlockIcon = createFormaIcon("QuoteBlockIcon", ICON_DEFINITIONS.QuoteBlockIcon);
export const ArrowRightIcon = createFormaIcon("ArrowRightIcon", ICON_DEFINITIONS.ArrowRightIcon);
export const ArrowUpRightIcon = createFormaIcon("ArrowUpRightIcon", ICON_DEFINITIONS.ArrowUpRightIcon);
export const CheckIcon = createFormaIcon("CheckIcon", ICON_DEFINITIONS.CheckIcon);
export const CloseIcon = createFormaIcon("CloseIcon", ICON_DEFINITIONS.CloseIcon);
export const SearchIcon = createFormaIcon("SearchIcon", ICON_DEFINITIONS.SearchIcon);
export const SunIcon = createFormaIcon("SunIcon", ICON_DEFINITIONS.SunIcon);
export const MoonIcon = createFormaIcon("MoonIcon", ICON_DEFINITIONS.MoonIcon);
export const VolumeIcon = createFormaIcon("VolumeIcon", ICON_DEFINITIONS.VolumeIcon);

export const FORMA_ICONS = {
  SwissGridIcon,
  ColumnsIcon,
  RulerIcon,
  CrosshairIcon,
  BaselineIcon,
  ProportionIcon,
  LayoutSplitIcon,
  AxisIcon,
  BauhausTriadIcon,
  CircleMarkIcon,
  SquareMarkIcon,
  TriangleMarkIcon,
  DiamondIcon,
  QuarterArcIcon,
  SwissCrossIcon,
  LayersIcon,
  SplitFlapIcon,
  RailwayClockIcon,
  DepartureIcon,
  CompassIcon,
  PulseWaveIcon,
  BroadcastIcon,
  SpeedGaugeIcon,
  SyncCycleIcon,
  TerminalIcon,
  CommandIcon,
  PaneBoxIcon,
  CodeBracketsIcon,
  KeyboardIcon,
  CpuChipIcon,
  GitBranchIcon,
  DatabaseIcon,
  TypographyIcon,
  PosterFrameIcon,
  IndexListIcon,
  BookSpecimenIcon,
  GlobeLangIcon,
  SparkKineticIcon,
  ExportSvgIcon,
  QuoteBlockIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  SearchIcon,
  SunIcon,
  MoonIcon,
  VolumeIcon,
} as const;

export const FORMA_ICON_NAMES = Object.keys(FORMA_ICONS) as FormaIconName[];

export const FORMA_ICON_CATEGORIES: Record<FormaIconName, FormaIconCategory> =
  Object.fromEntries(
    Object.entries(ICON_DEFINITIONS).map(([k, v]) => [k, v.category]),
  ) as Record<FormaIconName, FormaIconCategory>;
