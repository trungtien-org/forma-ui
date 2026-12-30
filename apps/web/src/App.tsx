import * as React from "react";
import {
  CommandPaletteTui,
  FORMA_THEMES,
  FORMA_THEME_META,
  FormaProvider,
  Kbd,
  Kinetic404,
  MoonIcon,
  SunIcon,
  SwissCrossIcon,
  SwissGridIcon,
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
const LOCALE_STORAGE_KEY = "forma-ui:locale";

const MOVEMENT_SWATCH: Record<FormaTheme, string> = {
  swiss: "#e1251b",
  bauhaus: "#1d4ed8",
  brutal: "#ffe500",
  tui: "#22e584",
  poster: "#ff4d00",
};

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

  let savedLocale: Locale = "en";
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "vi" || stored === "en") savedLocale = stored;
  } catch {
    // ignore storage restriction
  }
  const locale: Locale =
    rawLang === "vi" ? "vi" : rawLang === "en" ? "en" : savedLocale;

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
      ? `${brand} — Xưởng Áp Phích Chữ & Hệ Thống Thiết Kế Swiss, Bauhaus, Brutal, TUI, Poster`
      : `${brand} — Typographic Poster Workshop & 5-Movement Design System`;
  }
  return `${navLabel} — ${brand}`;
}

function getPageDescription(route: AppRoute, locale: Locale): string {
  if (route.page === "doc") {
    const item = ALL_SHOWCASE_ITEMS.find((i) => i.slug === route.slug);
    if (item) {
      return locale === "vi" ? item.descriptionVi : item.descriptionEn;
    }
  }
  return locale === "vi"
    ? `Forma UI v${APP_VERSION}: Hệ thống thiết kế chữ & lưới React 19 + Tailwind CSS v4 qua 5 trường phái (Swiss, Bauhaus, Brutal, TUI, Poster) với ${ALL_SHOWCASE_ITEMS.length} mục chuẩn shadcn.`
    : `Forma UI v${APP_VERSION}: Open-source React 19 + Tailwind CSS v4 typographic design system spanning 5 graphic movements (Swiss, Bauhaus, Brutal, TUI, Kinetic Poster) with ${ALL_SHOWCASE_ITEMS.length} shadcn-ready items.`;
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
  const [locale, setLocaleState] = React.useState<Locale>(initialLocale);
  const [route, setRoute] = React.useState<AppRoute>(initialRoute);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = React.useState(false);
  const themeMenuRef = React.useRef<HTMLDivElement | null>(null);

  const setLocale = React.useCallback((next: Locale | ((prev: Locale) => Locale)) => {
    setLocaleState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, resolved);
      } catch {
        // ignore
      }
      return resolved;
    });
  }, []);

  const {
    theme,
    setTheme,
    mode,
    setMode,
    toggleMode,
    gridOverlay,
    toggleGridOverlay,
    sound,
    toggleSound,
  } = useForma();

  const queryState: RouteQueryState = React.useMemo(
    () => ({ theme, mode, locale, grid: gridOverlay }),
    [theme, mode, locale, gridOverlay],
  );

  // Close movement popover on outside click or Escape
  React.useEffect(() => {
    if (!themeMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setThemeMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [themeMenuOpen]);

  // Sync <html lang>, document.title, canonical, and meta description
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = locale;
    document.title = getPageTitle(route, locale);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", getPageDescription(route, locale));
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && route.page !== "not-found") {
      const suffix =
        route.page === "overview"
          ? ""
          : route.page === "doc"
            ? `docs/${encodeURIComponent(route.slug)}`
            : route.page;
      canonical.setAttribute("href", `https://trungtien-org.github.io/forma-ui/${suffix}`);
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

  // Global keyboard shortcuts: 1-5 movements, M Light/Dark, G Grid (safely ignored inside form fields)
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
          if (nextTheme === "tui") setMode("dark");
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
  }, [paletteOpen, setTheme, setMode, toggleMode, toggleGridOverlay]);

  const navigate = React.useCallback(
    (nextRoute: AppRoute) => {
      setRoute(nextRoute);
      setMobileMenuOpen(false);
      setThemeMenuOpen(false);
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

  const primaryNav: Array<{ id: NavSection; label: string }> = React.useMemo(
    () => [
      { id: "components", label: t.nav.components },
      { id: "blocks", label: t.nav.blocks },
      { id: "studios", label: t.nav.studios },
      { id: "templates", label: t.nav.templates },
      { id: "icons", label: t.nav.icons },
      { id: "skills", label: t.nav.skills },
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
        onSelect: () => {
          setTheme(id);
          if (id === "tui") setMode("dark");
        },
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
        onSelect: () => setLocale((l) => (l === "en" ? "vi" : "en")),
      },
      {
        id: "toggle-sound",
        label: `${sound ? "Mute" : "Enable"} Mechanical Audio Feedback`,
        group: "AUDIO",
        onSelect: toggleSound,
      },
      {
        id: "nav-overview",
        label: `Go to ${t.nav.overview}`,
        group: "NAV",
        onSelect: () => navigateSection("overview"),
      },
      ...primaryNav.map((nav) => ({
        id: `nav-${nav.id}`,
        label: `Go to ${nav.label}`,
        group: "NAV",
        onSelect: () => navigateSection(nav.id),
      })),
      {
        id: "nav-releases",
        label: `Go to ${t.nav.releases}`,
        group: "NAV",
        onSelect: () => navigateSection("releases"),
      },
      ...ALL_SHOWCASE_ITEMS.map((item) => ({
        id: `doc-${item.slug}`,
        label: `${item.title} (${item.slug})`,
        group: item.kind === "block" ? "BLOCKS" : "COMPONENTS",
        description: locale === "vi" ? item.descriptionVi : item.descriptionEn,
        onSelect: () => navigateDoc(item.slug),
      })),
    ],
    [
      mode,
      gridOverlay,
      sound,
      locale,
      t,
      setTheme,
      setMode,
      toggleMode,
      toggleGridOverlay,
      toggleSound,
      setLocale,
      primaryNav,
      navigateSection,
      navigateDoc,
    ],
  );

  const activeNavSection: NavSection | null =
    route.page === "doc" || route.page === "not-found" ? null : route.page;

  const activeMovementMeta = FORMA_THEME_META[theme];

  const handleSelectMovement = (id: FormaTheme) => {
    setTheme(id);
    if (id === "tui") {
      setMode("dark");
    }
    setThemeMenuOpen(false);
  };

  // Real counts computed directly from registry-backed showcase data
  const counts = React.useMemo(() => {
    const foundation = ALL_SHOWCASE_ITEMS.filter((i) => i.category === "foundation").length;
    const baseUi = ALL_SHOWCASE_ITEMS.filter(
      (i) => i.kind === "ui" && i.category !== "foundation",
    ).length;
    const templates = ALL_SHOWCASE_ITEMS.filter((i) => i.category === "templates").length;
    const blocks = ALL_SHOWCASE_ITEMS.filter(
      (i) => i.kind === "block" && i.category !== "templates",
    ).length;
    return { total: ALL_SHOWCASE_ITEMS.length, foundation, baseUi, blocks, templates };
  }, []);

  return (
    <div className="forma-app-shell min-h-screen flex flex-col">
      {/* Skip to main content for keyboard users */}
      <a
        href="#forma-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--forma-fg)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--forma-bg)]"
      >
        {locale === "vi" ? "Chuyển tới nội dung chính" : "Skip to main content"}
      </a>

      {/* Calm single-row architectural header */}
      <header className="forma-topbar sticky top-0 z-40 border-b border-[var(--forma-border-subtle)] bg-[var(--forma-surface)]">
        <div className="forma-container px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand + Primary Nav */}
          <div className="flex items-center gap-6 min-w-0">
            <a
              href={getSectionHref("overview")}
              onClick={(e) => {
                e.preventDefault();
                navigateSection("overview");
              }}
              aria-current={activeNavSection === "overview" ? "page" : undefined}
              className="inline-flex items-center gap-2.5 shrink-0 group"
            >
              <span className="flex h-7 w-7 items-center justify-center bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border border-[var(--forma-border)]">
                <SwissCrossIcon size={15} />
              </span>
              <span className="forma-display text-base font-bold tracking-[-0.02em] text-[var(--forma-fg)]">
                Forma UI
              </span>
            </a>

            <nav
              aria-label={locale === "vi" ? "Điều hướng chính" : "Primary navigation"}
              className="hidden lg:flex items-center gap-1"
            >
              {primaryNav.map((item) => {
                const isActive = activeNavSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={getSectionHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateSection(item.id);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "whitespace-nowrap px-2.5 py-1.5 text-[13px] font-semibold border-b-2 border-[var(--forma-accent)] text-[var(--forma-fg)]"
                        : "whitespace-nowrap px-2.5 py-1.5 text-[13px] font-medium text-[var(--forma-muted)] hover:text-[var(--forma-fg)] transition-colors"
                    }
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Utility Controls — clear labels, zero cryptic abbreviations */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Movement Picker Popover (Desktop & Tablet) */}
            <div ref={themeMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-expanded={themeMenuOpen}
                aria-haspopup="menu"
                onClick={() => setThemeMenuOpen((v) => !v)}
                className="forma-touch-target inline-flex h-8 cursor-pointer items-center gap-2 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 shrink-0 border border-black/25"
                  style={{
                    backgroundColor: MOVEMENT_SWATCH[theme],
                    borderRadius: theme === "bauhaus" || theme === "poster" ? "9999px" : "0px",
                  }}
                />
                <span className="whitespace-nowrap">
                  {locale === "vi" ? activeMovementMeta.nameVi : activeMovementMeta.name}
                </span>
                <span aria-hidden="true" className="text-[10px] text-[var(--forma-muted)]">
                  ▾
                </span>
              </button>

              {themeMenuOpen ? (
                <div
                  role="menu"
                  aria-label={locale === "vi" ? "Chọn trường phái đồ họa" : "Select graphic movement"}
                  className="forma-frame absolute right-0 mt-1.5 w-64 bg-[var(--forma-surface)] p-2 z-50 flex flex-col gap-1"
                >
                  <div className="px-2 py-1 text-[11px] font-semibold text-[var(--forma-muted)]">
                    {locale === "vi" ? "5 Trường phái đồ họa (phím 1–5)" : "5 Graphic Movements (keys 1–5)"}
                  </div>
                  {FORMA_THEMES.map((id) => {
                    const meta = FORMA_THEME_META[id];
                    const active = theme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => handleSelectMovement(id)}
                        className={
                          active
                            ? "flex w-full cursor-pointer items-center justify-between gap-2 bg-[var(--forma-surface-alt)] px-2.5 py-2 text-left text-xs font-semibold text-[var(--forma-fg)] border-l-2 border-[var(--forma-accent)]"
                            : "flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]"
                        }
                      >
                        <span className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="inline-block h-2.5 w-2.5 shrink-0 border border-black/25"
                            style={{
                              backgroundColor: MOVEMENT_SWATCH[id],
                              borderRadius: id === "bauhaus" || id === "poster" ? "9999px" : "0px",
                            }}
                          />
                          <span>{locale === "vi" ? meta.nameVi : meta.name}</span>
                        </span>
                        <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
                          {active ? "✓" : meta.era.split("·")[0].trim()}
                        </span>
                      </button>
                    );
                  })}
                  <div className="mt-1 border-t border-[var(--forma-border-subtle)] pt-1.5 flex items-center justify-between gap-1 px-1">
                    <button
                      type="button"
                      onClick={() => toggleGridOverlay()}
                      className={
                        gridOverlay
                          ? "flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 bg-[var(--forma-fg)] text-[var(--forma-bg)] px-2 py-1.5 text-xs font-medium"
                          : "flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] px-2 py-1.5 text-xs font-medium"
                      }
                    >
                      <SwissGridIcon size={12} />
                      <span>{locale === "vi" ? "Lưới 12 cột" : "12-Col Grid"}</span>
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Search / Command Palette */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label={locale === "vi" ? "Tìm nhanh thành phần (Cmd+K)" : "Search components (Cmd+K)"}
              className="forma-touch-target hidden md:inline-flex h-8 min-w-[132px] cursor-pointer items-center justify-between gap-3 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 text-xs text-[var(--forma-muted)] hover:border-[var(--forma-border)] hover:text-[var(--forma-fg)]"
            >
              <span>{locale === "vi" ? "Tìm kiếm…" : "Search…"}</span>
              <Kbd>⌘K</Kbd>
            </button>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLocale((l) => (l === "en" ? "vi" : "en"))}
              aria-label={
                locale === "en"
                  ? "Chuyển sang tiếng Việt"
                  : "Switch language to English"
              }
              className="forma-touch-target inline-flex h-8 cursor-pointer items-center border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 text-xs font-semibold text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
            >
              {locale === "en" ? "VI" : "EN"}
            </button>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              onClick={toggleMode}
              aria-label={
                mode === "light"
                  ? locale === "vi"
                    ? "Chuyển sang nền tối"
                    : "Switch to dark mode"
                  : locale === "vi"
                    ? "Chuyển sang nền sáng"
                    : "Switch to light mode"
              }
              className="forma-touch-target inline-flex h-8 w-8 sm:w-auto sm:px-2.5 cursor-pointer items-center justify-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
            >
              {mode === "light" ? <MoonIcon size={14} /> : <SunIcon size={14} />}
              <span className="hidden xl:inline">
                {mode === "light"
                  ? locale === "vi"
                    ? "Tối"
                    : "Dark"
                  : locale === "vi"
                    ? "Sáng"
                    : "Light"}
              </span>
            </button>

            {/* Mobile Menu Button (< lg) */}
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="forma-mobile-drawer"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="forma-touch-target inline-flex lg:hidden h-8 cursor-pointer items-center gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-fg)] px-2.5 text-xs font-semibold text-[var(--forma-bg)]"
            >
              <span>{mobileMenuOpen ? "×" : "≡"}</span>
              <span>
                {mobileMenuOpen
                  ? locale === "vi"
                    ? "Đóng"
                    : "Close"
                  : "Menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer — full readable navigation & named movement buttons (zero 01–05 codes) */}
        {mobileMenuOpen ? (
          <div
            id="forma-mobile-drawer"
            className="lg:hidden border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-4 py-4 flex flex-col gap-4 max-h-[78vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setPaletteOpen(true);
              }}
              className="flex w-full items-center justify-between border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-3 py-2.5 text-sm text-[var(--forma-muted)]"
            >
              <span>{locale === "vi" ? "Tìm thành phần, khối, tài liệu…" : "Search components, blocks, docs…"}</span>
              <Kbd>⌘K</Kbd>
            </button>

            <nav aria-label={locale === "vi" ? "Menu di động" : "Mobile navigation"} className="grid grid-cols-2 gap-2">
              {[{ id: "overview" as NavSection, label: t.nav.overview }, ...primaryNav, { id: "releases" as NavSection, label: t.nav.releases }].map(
                (item) => (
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
                        ? "border border-[var(--forma-border)] bg-[var(--forma-fg)] px-3 py-2.5 text-sm font-semibold text-[var(--forma-bg)]"
                        : "border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-3 py-2.5 text-sm font-medium text-[var(--forma-fg)]"
                    }
                  >
                    {item.label}
                  </a>
                ),
              )}
            </nav>

            <div className="flex flex-col gap-2 border-t border-[var(--forma-border-subtle)] pt-3">
              <span className="text-xs font-semibold text-[var(--forma-muted)]">
                {locale === "vi" ? "Trường phái đồ họa" : "Graphic Movement"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FORMA_THEMES.map((id) => {
                  const meta = FORMA_THEME_META[id];
                  const active = theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectMovement(id)}
                      className={
                        active
                          ? "inline-flex items-center gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-accent)] px-3 py-2 text-xs font-semibold text-[var(--forma-accent-fg)]"
                          : "inline-flex items-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-3 py-2 text-xs font-medium text-[var(--forma-fg)]"
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 border border-black/25"
                        style={{ backgroundColor: MOVEMENT_SWATCH[id] }}
                      />
                      <span>{locale === "vi" ? meta.nameVi : meta.name}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={toggleGridOverlay}
                className="mt-1 inline-flex w-fit items-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-3 py-2 text-xs font-medium text-[var(--forma-fg)]"
              >
                <SwissGridIcon size={13} />
                <span>
                  {gridOverlay
                    ? locale === "vi"
                      ? "Ẩn lưới 12 cột"
                      : "Hide 12-Col Grid"
                    : locale === "vi"
                      ? "Hiện lưới 12 cột"
                      : "Show 12-Col Grid"}
                </span>
              </button>
            </div>
          </div>
        ) : null}
      </header>

      {/* Main Content */}
      <main id="forma-main" className="forma-container flex-1 px-4 sm:px-6 py-7 sm:py-10">
        {route.page === "overview" ? (
          <OverviewSection
            locale={locale}
            onNavigate={navigateSection}
            onOpenDoc={navigateDoc}
            getDocHref={getDocHref}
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
          <div className="max-w-3xl mx-auto flex flex-col gap-4 py-6">
            <Kinetic404 onGoHome={() => navigateSection("overview")} />
            <div className="text-center text-sm text-[var(--forma-muted)]">
              <a
                href={getSectionHref("overview")}
                onClick={(e) => {
                  e.preventDefault();
                  navigateSection("overview");
                }}
                className="font-semibold text-[var(--forma-accent)] hover:underline"
              >
                {locale === "vi"
                  ? "← Quay lại xưởng áp phích Forma UI"
                  : "← Return to Forma UI Workshop"}
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Calm Architectural Footer — honest counts & real links, no telemetry clutter */}
      <footer className="border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] mt-8">
        <div className="forma-container px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--forma-muted)]">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 text-[var(--forma-fg)] font-semibold">
              <span>@trungtien-org/forma-ui</span>
              <span className="forma-mono text-[var(--forma-muted)]">v{APP_VERSION}</span>
              <span>·</span>
              <span className="font-normal text-[var(--forma-muted)]">MIT</span>
            </div>
            <p className="m-0 leading-relaxed">
              {locale === "vi"
                ? `${counts.total} mục registry (${counts.foundation} nền tảng · ${counts.baseUi} Base UI · ${counts.blocks} khối · ${counts.templates} mẫu ứng dụng) · 48 SVG icons · Phím tắt: 1–5 trường phái, M sáng/tối, G lưới 12 cột.`
                : `${counts.total} registry items (${counts.foundation} foundation · ${counts.baseUi} Base UI · ${counts.blocks} blocks · ${counts.templates} templates) · 48 SVG icons · Keys: 1–5 movements, M mode, G grid.`}
            </p>
          </div>

          <nav
            aria-label={locale === "vi" ? "Liên kết chân trang" : "Footer links"}
            className="flex flex-wrap items-center gap-4 font-medium shrink-0"
          >
            <a
              href={getSectionHref("releases")}
              onClick={(e) => {
                e.preventDefault();
                navigateSection("releases");
              }}
              className="text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
            >
              {t.nav.releases}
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
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </footer>

      <CommandPaletteTui
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        commands={commands}
        placeholder={
          locale === "vi"
            ? "Tìm thành phần, trường phái hoặc chuyển trang…"
            : "Search components, movements, or jump to page…"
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
