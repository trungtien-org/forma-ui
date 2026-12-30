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

const DENSITIES: FormaDensity[] = ["compact", "balanced", "exhibition"];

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
        "forma-specimen-bar flex flex-wrap items-center justify-between gap-2 bg-[var(--forma-surface)] px-3 py-2",
        variant === "standalone" && "forma-frame",
        variant === "embedded" && "border-t border-[var(--forma-border-subtle)] px-0 py-1.5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Graphic movement">
        {FORMA_THEMES.map((id, idx) => {
          const meta = FORMA_THEME_META[id];
          const active = theme === id;
          const isTui = theme === "tui";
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
                "forma-touch-target forma-mono inline-flex cursor-pointer items-center gap-1.5 border-[var(--forma-border-width)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] transition-[transform,opacity,background-color,color,border-color,box-shadow]",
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
              <span className="opacity-70">{isTui ? `[${idx + 1}]` : `0${idx + 1}`}</span>
              <span>{locale === "vi" ? meta.nameVi : meta.name}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {!compact ? (
          <div className="hidden md:flex items-center border border-[var(--forma-border-subtle)]">
            {DENSITIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  playSound("keyClick");
                  setDensity(d);
                }}
                aria-pressed={density === d}
                className={cn(
                  "forma-touch-target forma-mono cursor-pointer px-2 py-1 text-[11px] font-bold uppercase",
                  density === d
                    ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                    : "text-[var(--forma-muted)] hover:text-[var(--forma-fg)]",
                )}
              >
                {d.slice(0, 3)}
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
          title={locale === "vi" ? "Phím tắt [G]: Bật/tắt lưới 12 cột Swiss" : "Hotkey [G]: Toggle 12-col Swiss grid"}
          className={cn(
            "forma-touch-target forma-mono inline-flex cursor-pointer items-center gap-1 border px-2 py-1 text-[11px] font-bold uppercase",
            gridOverlay
              ? "bg-[var(--forma-fg)] text-[var(--forma-bg)] border-[var(--forma-border)]"
              : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] border-[var(--forma-border-subtle)]",
          )}
        >
          <SwissGridIcon size={13} />
          <span>GRID</span>
        </button>

        <button
          type="button"
          onClick={() => toggleSound()}
          aria-pressed={sound}
          title={locale === "vi" ? "Âm thanh cơ khí Web Audio" : "Mechanical Web Audio FX"}
          className={cn(
            "forma-touch-target forma-mono inline-flex cursor-pointer items-center gap-1 border px-2 py-1 text-[11px] font-bold uppercase",
            sound
              ? "bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] border-[var(--forma-border)]"
              : "bg-[var(--forma-surface-alt)] text-[var(--forma-muted)] border-[var(--forma-border-subtle)]",
          )}
        >
          <VolumeIcon size={13} />
          <span>SFX</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            toggleMode();
          }}
          aria-label="Toggle Light/Dark mode"
          title={locale === "vi" ? "Phím tắt [M]: Đổi chế độ Sáng/Tối" : "Hotkey [M]: Toggle Light/Dark mode"}
          className="forma-touch-target forma-mono inline-flex cursor-pointer items-center gap-1 border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2 py-1 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
        >
          {mode === "light" ? <MoonIcon size={13} /> : <SunIcon size={13} />}
          <span>{mode === "light" ? "DARK" : "LIGHT"}</span>
        </button>
      </div>
    </div>
  );
}
