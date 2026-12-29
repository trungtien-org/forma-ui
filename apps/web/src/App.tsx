import * as React from "react";
import {
  CommandPaletteTui,
  FORMA_THEMES,
  FORMA_THEME_META,
  FormaProvider,
  GlobeLangIcon,
  Kbd,
  SwissCrossIcon,
  ThemeSpecimenBar,
  TuiStatusBar,
  useForma,
  type FormaMode,
  type FormaTheme,
  type TuiCommandItem,
} from "forma-ui";
import { COPY, type Locale, type NavSection } from "./i18n";
import { OverviewSection } from "./sections/OverviewSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { BlocksSection } from "./sections/BlocksSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";
import { IconsSection } from "./sections/IconsSection";
import { SkillsMcpSection } from "./sections/SkillsMcpSection";

function readInitialParams(): {
  theme: FormaTheme;
  mode: FormaMode;
  locale: Locale;
  section: NavSection;
  grid: boolean;
} {
  if (typeof window === "undefined") {
    return {
      theme: "swiss",
      mode: "light",
      locale: "en",
      section: "overview",
      grid: false,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme");
  const rawMode = params.get("mode");
  const rawLang = params.get("lang");
  const rawSection = params.get("section");
  const rawGrid = params.get("grid");

  const theme: FormaTheme =
    rawTheme && FORMA_THEMES.includes(rawTheme as FormaTheme)
      ? (rawTheme as FormaTheme)
      : "swiss";
  const mode: FormaMode =
    rawMode === "dark"
      ? "dark"
      : rawMode === "light"
        ? "light"
        : theme === "tui"
          ? "dark"
          : "light";
  const locale: Locale = rawLang === "vi" ? "vi" : "en";
  const validSections: NavSection[] = [
    "overview",
    "components",
    "blocks",
    "studios",
    "templates",
    "icons",
    "skills",
  ];
  const section: NavSection =
    rawSection && validSections.includes(rawSection as NavSection)
      ? (rawSection as NavSection)
      : "overview";

  return {
    theme,
    mode,
    locale,
    section,
    grid: rawGrid === "true",
  };
}

function FormaShell({
  initialLocale,
  initialSection,
}: {
  initialLocale: Locale;
  initialSection: NavSection;
}) {
  const [locale, setLocale] = React.useState<Locale>(initialLocale);
  const [section, setSection] = React.useState<NavSection>(initialSection);
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    gridOverlay,
    toggleGridOverlay,
    toggleSound,
  } = useForma();

  const t = COPY[locale];

  const navItems: Array<{ id: NavSection; label: string }> = [
    { id: "overview", label: t.nav.overview },
    { id: "components", label: t.nav.components },
    { id: "blocks", label: t.nav.blocks },
    { id: "studios", label: t.nav.studios },
    { id: "templates", label: t.nav.templates },
    { id: "icons", label: t.nav.icons },
    { id: "skills", label: t.nav.skills },
  ];

  const commands: TuiCommandItem[] = React.useMemo(
    () => [
      ...FORMA_THEMES.map((id) => ({
        id: `theme-${id}`,
        label: `Movement: ${FORMA_THEME_META[id].name} (${FORMA_THEME_META[id].nameVi})`,
        group: "THEME",
        description: FORMA_THEME_META[id].tagline,
        onSelect: () => setTheme(id),
      })),
      {
        id: "toggle-mode",
        label: `Switch to ${mode === "light" ? "Dark" : "Light"} Mode`,
        group: "MODE",
        shortcut: "M",
        onSelect: toggleMode,
      },
      {
        id: "toggle-grid",
        label: `${gridOverlay ? "Hide" : "Show"} 12-Column Swiss Grid Overlay`,
        group: "GRID",
        shortcut: "G",
        onSelect: toggleGridOverlay,
      },
      {
        id: "toggle-lang",
        label: `Switch Language to ${locale === "en" ? "Tiếng Việt (VI)" : "English (EN)"}`,
        group: "LANG",
        shortcut: "L",
        onSelect: () => setLocale((l) => (l === "en" ? "vi" : "en")),
      },
      {
        id: "toggle-sound",
        label: "Toggle Mechanical Web Audio Acoustics",
        group: "SFX",
        onSelect: toggleSound,
      },
      ...navItems.map((nav) => ({
        id: `nav-${nav.id}`,
        label: `Jump to ${nav.label}`,
        group: "NAV",
        onSelect: () => {
          setSection(nav.id);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      })),
    ],
    [mode, gridOverlay, locale, setTheme, toggleMode, toggleGridOverlay, toggleSound, navItems],
  );

  return (
    <div className="forma-app-shell min-h-screen flex flex-col">
      {/* Top Architectural Bar */}
      <header className="forma-topbar sticky top-0 z-40 border-b-[var(--forma-border-width)] border-[var(--forma-border)] bg-[var(--forma-surface)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-3 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSection("overview")}
              className="inline-flex items-center gap-2.5 cursor-pointer text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border border-[var(--forma-border)]">
                <SwissCrossIcon size={18} />
              </span>
              <span className="flex flex-col">
                <span className="forma-display text-base font-bold leading-none tracking-[-0.02em] text-[var(--forma-fg)]">
                  FORMA-UI
                </span>
                <span className="forma-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--forma-muted)] hidden sm:inline">
                  {t.brandSub}
                </span>
              </span>
            </button>

            <nav
              aria-label="Primary navigation"
              className="flex flex-wrap items-center gap-1"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  aria-current={section === item.id ? "page" : undefined}
                  className={
                    section === item.id
                      ? "forma-mono cursor-pointer bg-[var(--forma-fg)] text-[var(--forma-bg)] px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.06em]"
                      : "forma-mono cursor-pointer px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--forma-muted)] hover:text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]"
                  }
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale((l) => (l === "en" ? "vi" : "en"))}
                aria-label="Switch language EN/VI"
                className="forma-interactive forma-mono inline-flex items-center gap-1.5 bg-[var(--forma-surface-alt)] px-2.5 py-1.5 text-xs font-bold uppercase text-[var(--forma-fg)]"
              >
                <GlobeLangIcon size={14} />
                <span>{locale === "en" ? "EN → VI" : "VI → EN"}</span>
              </button>

              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="forma-interactive forma-mono hidden sm:inline-flex items-center gap-1.5 bg-[var(--forma-surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--forma-fg)]"
              >
                <span>CMD</span>
                <Kbd>⌘K</Kbd>
              </button>
            </div>
          </div>

          <ThemeSpecimenBar locale={locale} />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 py-8 sm:py-10">
        {section === "overview" ? (
          <OverviewSection
            locale={locale}
            onNavigate={(next) => {
              setSection(next);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        ) : section === "components" ? (
          <ComponentsSection locale={locale} />
        ) : section === "blocks" ? (
          <BlocksSection locale={locale} />
        ) : section === "studios" ? (
          <StudiosSection locale={locale} />
        ) : section === "templates" ? (
          <TemplatesSection locale={locale} />
        ) : section === "icons" ? (
          <IconsSection locale={locale} />
        ) : (
          <SkillsMcpSection locale={locale} />
        )}
      </main>

      {/* Persistent Architectural Status Footer */}
      <footer className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pb-6">
        <TuiStatusBar
          modeLabel={theme.toUpperCase()}
          context={`forma-ui :: ${mode} :: ${locale.toUpperCase()} :: ${section}`}
          hints={[
            { keys: "⌘K", label: locale === "vi" ? "Lệnh" : "Palette" },
            { keys: "GRID", label: gridOverlay ? "ON" : "OFF" },
            { keys: "MIT", label: "trungtien-org/forma-ui" },
          ]}
          rightTelemetry="104/104 LIVE · REACT 19 · TAILWIND V4"
        />
      </footer>

      <CommandPaletteTui
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        commands={commands}
        placeholder={
          locale === "vi"
            ? "Nhập tên lệnh, trường phái hoặc chuyển trang…"
            : "Type a command, graphic movement, or jump to section…"
        }
      />
    </div>
  );
}

export function App() {
  const init = React.useMemo(() => readInitialParams(), []);
  return (
    <FormaProvider
      defaultTheme={init.theme}
      defaultMode={init.mode}
      defaultGridOverlay={init.grid}
      defaultDensity="balanced"
    >
      <FormaShell initialLocale={init.locale} initialSection={init.section} />
    </FormaProvider>
  );
}
