import * as React from "react";
import {
  CommandPaletteTui,
  FORMA_THEMES,
  FORMA_THEME_META,
  FormaProvider,
  GlobeLangIcon,
  Kbd,
  Kinetic404,
  SwissCrossIcon,
  ThemeSpecimenBar,
  TuiStatusBar,
  useForma,
  type FormaMode,
  type FormaTheme,
  type TuiCommandItem,
} from "@trungtien-org/forma-ui";
import { APP_VERSION, COPY, type Locale, type NavSection } from "./i18n";
import {
  buildHref,
  parseRoute,
  type AppRoute,
  type RouteQueryState,
} from "./router";
import { ALL_SHOWCASE_ITEMS } from "./data/showcase-catalog";
import { OverviewSection } from "./sections/OverviewSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { BlocksSection } from "./sections/BlocksSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";
import { IconsSection } from "./sections/IconsSection";
import { SkillsMcpSection } from "./sections/SkillsMcpSection";
import { ReleasesSection } from "./sections/ReleasesSection";
import { ComponentDetailPage } from "./sections/ComponentDetailPage";

const GITHUB_REPO_URL = "https://github.com/trungtien-org/forma-ui";
const REGISTRY_JSON_URL = "https://trungtien-org.github.io/forma-ui/r/registry.json";
const LLMS_TXT_URL = "https://trungtien-org.github.io/forma-ui/llms.txt";

function readInitialBootstrap(): {
  theme: FormaTheme;
  mode: FormaMode;
  locale: Locale;
  route: AppRoute;
  grid: boolean;
  templateTab?: "agency" | "ops" | "tui" | "portfolio";
} {
  if (typeof window === "undefined") {
    return {
      theme: "swiss",
      mode: "light",
      locale: "en",
      route: { page: "overview" },
      grid: false,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme");
  const rawMode = params.get("mode");
  const rawLang = params.get("lang");
  const rawGrid = params.get("grid");
  const rawTemplate = params.get("template");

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
  const route = parseRoute(window.location.pathname, window.location.search);
  const templateTab =
    rawTemplate === "agency" ||
    rawTemplate === "ops" ||
    rawTemplate === "tui" ||
    rawTemplate === "portfolio"
      ? rawTemplate
      : undefined;

  return {
    theme,
    mode,
    locale,
    route,
    grid: rawGrid === "true",
    templateTab,
  };
}

function getPageTitle(route: AppRoute, locale: Locale): string {
  const brand = `Forma UI v${APP_VERSION}`;
  if (route.page === "doc") {
    const item = ALL_SHOWCASE_ITEMS.find((i) => i.slug === route.slug);
    if (item) return `${item.title} — ${brand}`;
    return `404 — ${brand}`;
  }
  if (route.page === "not-found") {
    return locale === "vi" ? `404 Không tìm thấy — ${brand}` : `404 Not Found — ${brand}`;
  }
  const navLabel = COPY[locale].nav[route.page];
  if (route.page === "overview") {
    return locale === "vi"
      ? `${brand} — Hệ thống Thiết kế Đồ họa Swiss, Bauhaus, Brutal, TUI & Poster`
      : `${brand} — Swiss Graphic, Bauhaus, Brutal, TUI & Kinetic Poster System`;
  }
  return `${navLabel} — ${brand}`;
}

function FormaShell({
  initialLocale,
  initialRoute,
  initialTemplateTab,
}: {
  initialLocale: Locale;
  initialRoute: AppRoute;
  initialTemplateTab?: "agency" | "ops" | "tui" | "portfolio";
}) {
  const [locale, setLocale] = React.useState<Locale>(initialLocale);
  const [route, setRoute] = React.useState<AppRoute>(initialRoute);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    gridOverlay,
    toggleGridOverlay,
    toggleSound,
  } = useForma();

  const queryState: RouteQueryState = React.useMemo(
    () => ({ theme, mode, locale, grid: gridOverlay }),
    [theme, mode, locale, gridOverlay],
  );

  // Sync <html lang>, document.title, and meta description whenever route or locale changes
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = locale;
    document.title = getPageTitle(route, locale);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        locale === "vi"
          ? "Forma UI v2.4: Hệ thống thiết kế React 19 + Tailwind CSS v4 với 5 trường phái đồ họa (Swiss, Bauhaus, Brutal, TUI, Poster), 117 mục chuẩn shadcn, bảng lật Split-Flap và đồng hồ SBB."
          : "Forma UI v2.4: Open-source React 19 + Tailwind CSS v4 design system spanning 5 graphic movements (Swiss, Bauhaus, Brutal, TUI, Kinetic Poster) with 117 shadcn-ready items.",
      );
    }
  }, [locale, route]);

  // Sync URL query params (theme, mode, lang, grid) via replaceState without breaking 404 pathname
  const mountedRef = React.useRef(false);
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (route.page === "not-found") return;
    const nextHref = buildHref(route, queryState);
    if (window.location.pathname + window.location.search !== nextHref) {
      window.history.replaceState(null, "", nextHref);
    }
  }, [route, queryState]);

  // Listen to browser back / forward navigation
  React.useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
      setMobileMenuOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Global keyboard-first TUI / Swiss ergonomics: 1-5 movements, M Light/Dark, G Grid (ignored in form fields)
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (paletteOpen || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key >= "1" && event.key <= "5") {
        const idx = Number(event.key) - 1;
        const nextTheme = FORMA_THEMES[idx];
        if (nextTheme) {
          event.preventDefault();
          setTheme(nextTheme);
        }
        return;
      }
      const lower = event.key.toLowerCase();
      if (lower === "m") {
        event.preventDefault();
        toggleMode();
      } else if (lower === "g") {
        event.preventDefault();
        toggleGridOverlay();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, setTheme, toggleMode, toggleGridOverlay]);

  const navigate = React.useCallback(
    (nextRoute: AppRoute) => {
      setRoute(nextRoute);
      setMobileMenuOpen(false);
      if (typeof window !== "undefined") {
        const href = buildHref(nextRoute, queryState);
        window.history.pushState(null, "", href);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [queryState],
  );

  const navigateSection = React.useCallback(
    (section: NavSection) => navigate({ page: section }),
    [navigate],
  );

  const navigateDoc = React.useCallback(
    (slug: string) => navigate({ page: "doc", slug }),
    [navigate],
  );

  const getSectionHref = React.useCallback(
    (section: NavSection) => buildHref({ page: section }, queryState),
    [queryState],
  );

  const getDocHref = React.useCallback(
    (slug: string) => buildHref({ page: "doc", slug }, queryState),
    [queryState],
  );

  const t = COPY[locale];

  const navItems: Array<{ id: NavSection; label: string }> = React.useMemo(
    () => [
      { id: "overview", label: t.nav.overview },
      { id: "components", label: t.nav.components },
      { id: "blocks", label: t.nav.blocks },
      { id: "studios", label: t.nav.studios },
      { id: "templates", label: t.nav.templates },
      { id: "icons", label: t.nav.icons },
      { id: "skills", label: t.nav.skills },
      { id: "releases", label: t.nav.releases },
    ],
    [t],
  );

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
        onSelect: () => navigateSection(nav.id),
      })),
      ...ALL_SHOWCASE_ITEMS.slice(0, 20).map((item) => ({
        id: `doc-${item.slug}`,
        label: `Docs: ${item.title} (${item.slug})`,
        group: "DOCS",
        onSelect: () => navigateDoc(item.slug),
      })),
    ],
    [
      mode,
      gridOverlay,
      locale,
      setTheme,
      toggleMode,
      toggleGridOverlay,
      toggleSound,
      navItems,
      navigateSection,
      navigateDoc,
    ],
  );

  const activeNavSection: NavSection | null =
    route.page === "doc" || route.page === "not-found" ? null : route.page;

  const contextLabel =
    route.page === "doc"
      ? `docs/${route.slug}`
      : route.page === "not-found"
        ? `404:${route.pathname}`
        : route.page;

  return (
    <div className="forma-app-shell min-h-screen flex flex-col">
      {/* Top Architectural Bar — Compact single-row on mobile (< lg) + 1-tap movement swatch strip */}
      <header className="forma-topbar sticky top-0 z-40 border-b-[var(--forma-border-width)] border-[var(--forma-border)] bg-[var(--forma-surface)]">
        <div className="forma-container px-4 sm:px-6 py-2.5 lg:py-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3">
            <a
              href={getSectionHref("overview")}
              onClick={(e) => {
                e.preventDefault();
                navigateSection("overview");
              }}
              className="inline-flex items-center gap-2.5 text-left shrink-0"
            >
              <span className="flex h-8 w-8 items-center justify-center bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border border-[var(--forma-border)]">
                <SwissCrossIcon size={18} />
              </span>
              <span className="flex flex-col">
                <span className="forma-display text-base font-bold leading-none tracking-[-0.02em] text-[var(--forma-fg)]">
                  FORMA-UI
                </span>
                <span className="forma-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--forma-muted)] hidden xl:inline">
                  {t.brandSub}
                </span>
              </span>
            </a>

            {/* Desktop Primary Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex flex-wrap items-center gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={getSectionHref(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateSection(item.id);
                  }}
                  aria-current={activeNavSection === item.id ? "page" : undefined}
                  className={
                    activeNavSection === item.id
                      ? "forma-mono whitespace-nowrap px-2 py-1.5 text-xs font-bold uppercase tracking-[0.05em]"
                      : "forma-mono whitespace-nowrap px-2 py-1.5 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--forma-muted)] hover:text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]"
                  }
                  style={
                    activeNavSection === item.id
                      ? {
                          backgroundColor: "var(--forma-nav-active-bg)",
                          color: "var(--forma-nav-active-fg)",
                        }
                      : undefined
                  }
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLocale((l) => (l === "en" ? "vi" : "en"))}
                aria-label="Switch language EN/VI"
                className="forma-interactive forma-mono inline-flex items-center gap-1.5 bg-[var(--forma-surface-alt)] px-2.5 py-1.5 text-xs font-bold uppercase text-[var(--forma-fg)]"
              >
                <GlobeLangIcon size={14} />
                <span>{locale === "en" ? "EN→VI" : "VI→EN"}</span>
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

              {/* Mobile Menu & Theme Drawer Trigger (< lg) */}
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="forma-mobile-drawer"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="forma-interactive forma-mono inline-flex lg:hidden items-center gap-1.5 bg-[var(--forma-fg)] px-2.5 py-1.5 text-xs font-bold uppercase text-[var(--forma-bg)]"
              >
                <span>{mobileMenuOpen ? "×" : "≡"}</span>
                <span>{mobileMenuOpen ? (locale === "vi" ? "ĐÓNG" : "CLOSE") : "MENU"}</span>
              </button>
            </div>
          </div>

          {/* Desktop Theme Specimen Bar (embedded removes redundant outer frame border) */}
          <div className="hidden lg:block">
            <ThemeSpecimenBar locale={locale} variant="embedded" />
          </div>

          {/* Mobile 1-tap 5-Movement Quick Strip (< lg) */}
          <div
            role="group"
            aria-label={locale === "vi" ? "Đổi nhanh trường phái" : "Quick switch movement"}
            className="flex lg:hidden items-center justify-between gap-2 border-t border-[var(--forma-border-subtle)] pt-1.5"
          >
            <div className="flex flex-nowrap items-center gap-1 overflow-visible">
              {FORMA_THEMES.map((id, idx) => {
                const active = theme === id;
                const dotColor =
                  id === "swiss"
                    ? "#e1251b"
                    : id === "bauhaus"
                      ? "#1d4ed8"
                      : id === "brutal"
                        ? "#ffe500"
                        : id === "tui"
                          ? "#22e584"
                          : "#ff4d00";
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    aria-label={
                      locale === "vi"
                        ? FORMA_THEME_META[id].nameVi
                        : FORMA_THEME_META[id].name
                    }
                    onClick={() => setTheme(id)}
                    className={
                      active
                        ? "forma-touch-target-y forma-mono inline-flex h-7 min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2 text-[10px] font-bold uppercase text-[var(--forma-accent-fg)]"
                        : "forma-touch-target-y forma-mono inline-flex h-7 min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-2 text-[10px] font-bold uppercase text-[var(--forma-fg)]"
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="block h-2 w-2 shrink-0 border border-current/40"
                      style={{
                        backgroundColor: dotColor,
                        borderRadius: id === "bauhaus" || id === "poster" ? "9999px" : "0px",
                      }}
                    />
                    <span>{`0${idx + 1}`}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={toggleMode}
              aria-label="Toggle Light/Dark mode"
              className="forma-touch-target-y forma-mono h-7 min-w-[44px] shrink-0 cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2.5 text-[10px] font-bold uppercase text-[var(--forma-fg)]"
            >
              {mode === "light" ? "DARK" : "LIGHT"}
            </button>
          </div>

          {/* Mobile Collapsible Navigation & Theme Panel */}
          {mobileMenuOpen ? (
            <div
              id="forma-mobile-drawer"
              className="lg:hidden flex flex-col gap-3 border-t border-[var(--forma-border)] pt-3 max-h-[75vh] overflow-y-auto"
            >
              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={getSectionHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateSection(item.id);
                    }}
                    aria-current={activeNavSection === item.id ? "page" : undefined}
                    className={
                      activeNavSection === item.id
                        ? "forma-mono border border-[var(--forma-border)] bg-[var(--forma-fg)] text-[var(--forma-bg)] px-2.5 py-2 text-xs font-bold uppercase"
                        : "forma-mono border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] px-2.5 py-2 text-xs font-semibold uppercase"
                    }
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <ThemeSpecimenBar locale={locale} compact />
            </div>
          ) : null}
        </div>
      </header>

      {/* Main Content */}
      <main className="forma-container flex-1 px-4 sm:px-6 py-8 sm:py-10">
        {route.page === "overview" ? (
          <OverviewSection
            locale={locale}
            onNavigate={navigateSection}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        ) : route.page === "components" ? (
          <ComponentsSection
            locale={locale}
            onOpenDoc={navigateDoc}
            getDocHref={getDocHref}
          />
        ) : route.page === "blocks" ? (
          <BlocksSection
            locale={locale}
            onOpenDoc={navigateDoc}
            getDocHref={getDocHref}
          />
        ) : route.page === "doc" ? (
          <ComponentDetailPage
            slug={route.slug}
            locale={locale}
            onNavigateSection={navigateSection}
            onNavigateDoc={navigateDoc}
            getSectionHref={getSectionHref}
            getDocHref={getDocHref}
          />
        ) : route.page === "studios" ? (
          <StudiosSection locale={locale} />
        ) : route.page === "templates" ? (
          <TemplatesSection locale={locale} initialTemplate={initialTemplateTab} />
        ) : route.page === "icons" ? (
          <IconsSection locale={locale} />
        ) : route.page === "skills" ? (
          <SkillsMcpSection locale={locale} />
        ) : route.page === "releases" ? (
          <ReleasesSection locale={locale} />
        ) : (
          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            <Kinetic404 onGoHome={() => navigateSection("overview")} />
            <div className="forma-mono text-center text-xs text-[var(--forma-muted)]">
              <a
                href={getSectionHref("overview")}
                onClick={(e) => {
                  e.preventDefault();
                  navigateSection("overview");
                }}
                className="font-bold text-[var(--forma-accent)] hover:underline"
              >
                {locale === "vi"
                  ? "← Quay lại trang chủ Forma UI"
                  : "← Return to Forma UI Index"}
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Persistent Architectural Footer with Real External & Internal Links */}
      <footer className="forma-container px-4 sm:px-6 pb-6 flex flex-col gap-3">
        <div className="forma-frame bg-[var(--forma-surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 forma-mono text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[var(--forma-muted)]">
            <span className="font-bold text-[var(--forma-fg)]">
              @trungtien-org/forma-ui v{APP_VERSION}
            </span>
            <span>·</span>
            <span>MIT License</span>
          </div>
          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-4 font-bold uppercase text-[11px]"
          >
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
            >
              GitHub ↗
            </a>
            <a
              href={REGISTRY_JSON_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
            >
              Registry JSON ↗
            </a>
            <a
              href={LLMS_TXT_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
            >
              llms.txt ↗
            </a>
            <a
              href={getSectionHref("releases")}
              onClick={(e) => {
                e.preventDefault();
                navigateSection("releases");
              }}
              className="text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
            >
              {locale === "vi" ? "Phát hành" : "Releases"}
            </a>
          </nav>
        </div>

        <TuiStatusBar
          modeLabel={theme.toUpperCase()}
          context={`forma-ui v${APP_VERSION} :: ${mode} :: ${locale.toUpperCase()} :: ${contextLabel}`}
          hints={[
            { keys: "1-5", label: locale === "vi" ? "Trường phái" : "Movements" },
            { keys: "M", label: mode === "light" ? "Dark" : "Light" },
            { keys: "G", label: gridOverlay ? "Grid:ON" : "Grid:OFF" },
            { keys: "⌘K", label: locale === "vi" ? "Lệnh" : "Palette" },
          ]}
          rightTelemetry="117/117 LIVE · REACT 19 · TAILWIND V4"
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
  const init = React.useMemo(() => readInitialBootstrap(), []);
  return (
    <FormaProvider
      defaultTheme={init.theme}
      defaultMode={init.mode}
      defaultGridOverlay={init.grid}
      defaultDensity="balanced"
    >
      <FormaShell
        initialLocale={init.locale}
        initialRoute={init.route}
        initialTemplateTab={init.templateTab}
      />
    </FormaProvider>
  );
}
