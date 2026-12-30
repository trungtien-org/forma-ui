/**
 * @registry
 * name="theme-specimen-bar"
 * type="block"
 * title="ThemeSpecimenBar"
 * description="Drop-in live control bar for switching Forma's 5 graphic movements, Light/Dark mode, exposed Swiss Grid overlay, density, and mechanical sound."
 * dependencies=""
 * registryDependencies="forma-provider, forma-icons"
 */
import { cn } from "../lib/cn";
import {
  FORMA_THEMES,
  FORMA_THEME_META,
  type FormaDensity,
} from "../lib/types";
import { useForma } from "../provider/FormaProvider";
import {
  MoonIcon,
  SunIcon,
  SwissGridIcon,
  VolumeIcon,
} from "../icons/FormaIcon";

export interface ThemeSpecimenBarProps {
  locale?: "en" | "vi";
  compact?: boolean;
  variant?: "standalone" | "embedded";
  className?: string;
}

const DENSITIES: Array<{ id: FormaDensity; en: string; vi: string }> = [
  { id: "compact", en: "Compact", vi: "Gọn" },
  { id: "balanced", en: "Balanced", vi: "Cân bằng" },
  { id: "exhibition", en: "Exhibition", vi: "Triển lãm" },
];

export function ThemeSpecimenBar({
  locale = "en",
  compact = false,
  variant = "standalone",
  className,
}: ThemeSpecimenBarProps) {
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    gridOverlay,
    toggleGridOverlay,
    density,
    setDensity,
    sound,
    toggleSound,
    playSound,
  } = useForma();

  return (
    <div
      className={cn(
        "forma-specimen-bar flex flex-wrap items-center justify-between gap-2.5 bg-[var(--forma-surface)] px-3 py-2",
        variant === "standalone" && "forma-frame",
        variant === "embedded" && "border-t border-[var(--forma-border-subtle)] px-0 py-1.5",
        className,
      )}
    >
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label={locale === "vi" ? "Trường phái đồ họa" : "Graphic movement"}
      >
        {FORMA_THEMES.map((id, idx) => {
          const meta = FORMA_THEME_META[id];
          const active = theme === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setTheme(id);
              }}
              aria-pressed={active}
              title={
                locale === "vi"
                  ? `Phím tắt [${idx + 1}]: ${meta.nameVi}`
                  : `Hotkey [${idx + 1}]: ${meta.name}`
              }
              className={cn(
                "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border-[var(--forma-border-width)] px-2.5 py-1.5 text-xs font-semibold transition-[transform,opacity,background-color,color,border-color,box-shadow]",
                active
                  ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border-[var(--forma-border)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-fg)] border-[var(--forma-border-subtle)] hover:border-[var(--forma-border)] hover:bg-[var(--forma-surface-alt)]",
              )}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 border border-current/40"
                style={{
                  backgroundColor:
                    id === "swiss"
                      ? "#e1251b"
                      : id === "bauhaus"
                        ? "#1d4ed8"
                        : id === "brutal"
                          ? "#ffe500"
                          : id === "tui"
                            ? "#22e584"
                            : "#ff4d00",
                  borderRadius: id === "bauhaus" || id === "poster" ? "9999px" : "0px",
                }}
              />
              <span>{locale === "vi" ? meta.nameVi : meta.name}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {!compact ? (
          <div
            role="group"
            aria-label={locale === "vi" ? "Mật độ bố cục" : "Layout density"}
            className="hidden md:flex items-center border border-[var(--forma-border-subtle)]"
          >
            {DENSITIES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  playSound("keyClick");
                  setDensity(d.id);
                }}
                aria-pressed={density === d.id}
                className={cn(
                  "forma-touch-target cursor-pointer px-2.5 py-1 text-xs font-medium",
                  density === d.id
                    ? "bg-[var(--forma-fg)] text-[var(--forma-bg)] font-semibold"
                    : "text-[var(--forma-muted)] hover:text-[var(--forma-fg)]",
                )}
              >
                {locale === "vi" ? d.vi : d.en}
              </button>
            ))}
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            toggleGridOverlay();
          }}
          aria-pressed={gridOverlay}
          title={locale === "vi" ? "Phím tắt [G]: Hiện lưới 12 cột Thụy Sĩ" : "Hotkey [G]: Show 12-column Swiss grid"}
          className={cn(
            "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-medium",
            gridOverlay
              ? "bg-[var(--forma-fg)] text-[var(--forma-bg)] border-[var(--forma-border)] font-semibold"
              : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] border-[var(--forma-border-subtle)]",
          )}
        >
          <SwissGridIcon size={13} />
          <span>{locale === "vi" ? "Lưới 12 cột" : "12-Col Grid"}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleSound()}
          aria-pressed={sound}
          title={locale === "vi" ? "Âm thanh phản hồi cơ khí (tắt mặc định)" : "Mechanical audio feedback (off by default)"}
          className={cn(
            "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-medium",
            sound
              ? "bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] border-[var(--forma-border)] font-semibold"
              : "bg-[var(--forma-surface-alt)] text-[var(--forma-muted)] border-[var(--forma-border-subtle)]",
          )}
        >
          <VolumeIcon size={13} />
          <span>{locale === "vi" ? "Âm thanh" : "Sound"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            toggleMode();
          }}
          aria-label={locale === "vi" ? "Đổi chế độ Sáng hoặc Tối" : "Toggle Light or Dark mode"}
          title={locale === "vi" ? "Phím tắt [M]: Đổi Sáng/Tối" : "Hotkey [M]: Toggle Light/Dark"}
          className="forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2.5 py-1 text-xs font-semibold text-[var(--forma-fg)]"
        >
          {mode === "light" ? <MoonIcon size={13} /> : <SunIcon size={13} />}
          <span>
            {mode === "light"
              ? locale === "vi"
                ? "Tối"
                : "Dark"
              : locale === "vi"
                ? "Sáng"
                : "Light"}
          </span>
        </button>
      </div>
    </div>
  );
}
