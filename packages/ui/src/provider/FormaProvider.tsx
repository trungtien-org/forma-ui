import * as React from "react";
import { cn } from "../lib/cn";
import { playFormaSound } from "../lib/sound";
import type {
  FormaDensity,
  FormaMode,
  FormaSoundEffect,
  FormaTarget,
  FormaTheme,
} from "../lib/types";

export interface FormaContextValue {
  theme: FormaTheme;
  setTheme: (theme: FormaTheme) => void;
  mode: FormaMode;
  setMode: (mode: FormaMode) => void;
  toggleMode: () => void;
  density: FormaDensity;
  setDensity: (density: FormaDensity) => void;
  gridOverlay: boolean;
  setGridOverlay: (enabled: boolean) => void;
  toggleGridOverlay: () => void;
  sound: boolean;
  setSound: (enabled: boolean) => void;
  toggleSound: () => void;
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
  playSound: (effect: FormaSoundEffect, volume?: number) => void;
}

const FormaContext = React.createContext<FormaContextValue | null>(null);

function readOsReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  return Boolean(mq?.matches);
}

export interface FormaProviderProps {
  children: React.ReactNode;
  defaultTheme?: FormaTheme;
  theme?: FormaTheme;
  onThemeChange?: (theme: FormaTheme) => void;
  defaultMode?: FormaMode;
  mode?: FormaMode;
  onModeChange?: (mode: FormaMode) => void;
  defaultDensity?: FormaDensity;
  density?: FormaDensity;
  onDensityChange?: (density: FormaDensity) => void;
  defaultGridOverlay?: boolean;
  gridOverlay?: boolean;
  onGridOverlayChange?: (enabled: boolean) => void;
  defaultSound?: boolean;
  sound?: boolean;
  onSoundChange?: (enabled: boolean) => void;
  defaultReducedMotion?: boolean;
  reducedMotion?: boolean;
  target?: FormaTarget;
  className?: string;
}

export function FormaProvider({
  children,
  defaultTheme = "swiss",
  theme: controlledTheme,
  onThemeChange,
  defaultMode = "light",
  mode: controlledMode,
  onModeChange,
  defaultDensity = "balanced",
  density: controlledDensity,
  onDensityChange,
  defaultGridOverlay = false,
  gridOverlay: controlledGridOverlay,
  onGridOverlayChange,
  defaultSound = false,
  sound: controlledSound,
  onSoundChange,
  defaultReducedMotion,
  reducedMotion: controlledReducedMotion,
  target = "root",
  className,
}: FormaProviderProps) {
  const [uncontrolledTheme, setUncontrolledTheme] =
    React.useState<FormaTheme>(defaultTheme);
  const [uncontrolledMode, setUncontrolledMode] =
    React.useState<FormaMode>(defaultMode);
  const [uncontrolledDensity, setUncontrolledDensity] =
    React.useState<FormaDensity>(defaultDensity);
  const [uncontrolledGrid, setUncontrolledGrid] =
    React.useState<boolean>(defaultGridOverlay);
  const [uncontrolledSound, setUncontrolledSound] =
    React.useState<boolean>(defaultSound);
  const [uncontrolledReducedMotion, setUncontrolledReducedMotion] =
    React.useState<boolean>(() =>
      defaultReducedMotion !== undefined
        ? defaultReducedMotion
        : readOsReducedMotion(),
    );
  const manualReducedMotionRef = React.useRef(defaultReducedMotion !== undefined);

  React.useEffect(() => {
    if (
      controlledReducedMotion !== undefined ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    if (!manualReducedMotionRef.current) {
      setUncontrolledReducedMotion(Boolean(mq.matches));
    }

    const onChange = (event: MediaQueryListEvent) => {
      if (!manualReducedMotionRef.current) {
        setUncontrolledReducedMotion(event.matches);
      }
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    if (typeof mq.addListener === "function") {
      mq.addListener(onChange);
      return () => mq.removeListener?.(onChange);
    }
  }, [controlledReducedMotion]);

  const setReducedMotion = React.useCallback((next: boolean) => {
    manualReducedMotionRef.current = true;
    setUncontrolledReducedMotion(next);
  }, []);

  const theme = controlledTheme ?? uncontrolledTheme;
  const mode = controlledMode ?? uncontrolledMode;
  const density = controlledDensity ?? uncontrolledDensity;
  const gridOverlay = controlledGridOverlay ?? uncontrolledGrid;
  const sound = controlledSound ?? uncontrolledSound;
  const reducedMotion = controlledReducedMotion ?? uncontrolledReducedMotion;

  const setTheme = React.useCallback(
    (next: FormaTheme) => {
      if (controlledTheme === undefined) setUncontrolledTheme(next);
      onThemeChange?.(next);
    },
    [controlledTheme, onThemeChange],
  );

  const setMode = React.useCallback(
    (next: FormaMode) => {
      if (controlledMode === undefined) setUncontrolledMode(next);
      onModeChange?.(next);
    },
    [controlledMode, onModeChange],
  );

  const toggleMode = React.useCallback(() => {
    setMode(mode === "light" ? "dark" : "light");
  }, [mode, setMode]);

  const setDensity = React.useCallback(
    (next: FormaDensity) => {
      if (controlledDensity === undefined) setUncontrolledDensity(next);
      onDensityChange?.(next);
    },
    [controlledDensity, onDensityChange],
  );

  const setGridOverlay = React.useCallback(
    (next: boolean) => {
      if (controlledGridOverlay === undefined) setUncontrolledGrid(next);
      onGridOverlayChange?.(next);
    },
    [controlledGridOverlay, onGridOverlayChange],
  );

  const toggleGridOverlay = React.useCallback(() => {
    setGridOverlay(!gridOverlay);
  }, [gridOverlay, setGridOverlay]);

  const setSound = React.useCallback(
    (next: boolean) => {
      if (controlledSound === undefined) setUncontrolledSound(next);
      onSoundChange?.(next);
    },
    [controlledSound, onSoundChange],
  );

  const toggleSound = React.useCallback(() => {
    setSound(!sound);
  }, [sound, setSound]);

  const playSound = React.useCallback(
    (effect: FormaSoundEffect, volume?: number) => {
      if (!sound) return;
      playFormaSound(effect, volume);
    },
    [sound],
  );

  const prevThemeModeRef = React.useRef<{ theme: FormaTheme; mode: FormaMode } | null>(null);

  React.useEffect(() => {
    if (target !== "root" || typeof document === "undefined") return;
    const root = document.documentElement;
    const prev = prevThemeModeRef.current;
    const changed = prev !== null && (prev.theme !== theme || prev.mode !== mode);
    prevThemeModeRef.current = { theme, mode };

    let raf1 = 0;
    let raf2 = 0;
    if (changed) {
      root.setAttribute("data-forma-switching", "true");
    }

    root.setAttribute("data-forma-theme", theme);
    root.setAttribute("data-forma-mode", mode);
    root.setAttribute("data-forma-density", density);
    root.setAttribute("data-forma-grid", String(gridOverlay));
    root.setAttribute("data-forma-reduced-motion", String(reducedMotion));
    root.style.colorScheme = mode;

    if (changed && typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          root.removeAttribute("data-forma-switching");
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
        root.removeAttribute("data-forma-switching");
      };
    }
    if (changed) {
      root.removeAttribute("data-forma-switching");
    }
  }, [target, theme, mode, density, gridOverlay, reducedMotion]);

  const value = React.useMemo<FormaContextValue>(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      density,
      setDensity,
      gridOverlay,
      setGridOverlay,
      toggleGridOverlay,
      sound,
      setSound,
      toggleSound,
      reducedMotion,
      setReducedMotion,
      playSound,
    }),
    [
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      density,
      setDensity,
      gridOverlay,
      setGridOverlay,
      toggleGridOverlay,
      sound,
      setSound,
      toggleSound,
      reducedMotion,
      setReducedMotion,
      playSound,
    ],
  );

  if (target === "self") {
    return (
      <FormaContext.Provider value={value}>
        <div
          data-forma-theme={theme}
          data-forma-mode={mode}
          data-forma-density={density}
          data-forma-grid={String(gridOverlay)}
          data-forma-reduced-motion={String(reducedMotion)}
          className={cn("forma-scoped-stage", className)}
        >
          {children}
        </div>
      </FormaContext.Provider>
    );
  }

  return (
    <FormaContext.Provider value={value}>
      {children}
      <div
        aria-hidden="true"
        className="forma-grid-overlay"
        data-active={String(gridOverlay)}
      >
        <div className="forma-grid-overlay-inner">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="forma-grid-overlay-col" />
          ))}
        </div>
      </div>
    </FormaContext.Provider>
  );
}

const FALLBACK_CONTEXT: FormaContextValue = {
  theme: "swiss",
  setTheme: () => {},
  mode: "light",
  setMode: () => {},
  toggleMode: () => {},
  density: "balanced",
  setDensity: () => {},
  gridOverlay: false,
  setGridOverlay: () => {},
  toggleGridOverlay: () => {},
  sound: false,
  setSound: () => {},
  toggleSound: () => {},
  reducedMotion: false,
  setReducedMotion: () => {},
  playSound: () => {},
};

export function useForma(): FormaContextValue {
  const ctx = React.useContext(FormaContext);
  return ctx ?? FALLBACK_CONTEXT;
}
