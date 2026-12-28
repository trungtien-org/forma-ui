/**
 * @registry
 * name="animated-number"
 * type="ui"
 * title="AnimatedNumber"
 * description="High-precision tabular-nums numeric counter with smooth stepped interpolation and optional unit/delta readout."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface AnimatedNumberProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
}

export function AnimatedNumber({
  value,
  durationMs = 520,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "en-US",
  className,
  ...props
}: AnimatedNumberProps) {
  const { reducedMotion } = useForma();
  const [display, setDisplay] = React.useState(value);
  const prevRef = React.useRef(value);

  React.useEffect(() => {
    if (reducedMotion || durationMs <= 0) {
      prevRef.current = value;
      setDisplay(value);
      return;
    }

    const from = prevRef.current;
    const to = value;
    if (from === to) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (to - from) * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = to;
        setDisplay(to);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs, reducedMotion]);

  const formatted = React.useMemo(() => {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(display);
  }, [display, decimals, locale]);

  return (
    <span
      className={cn("forma-mono forma-tabular inline-flex items-baseline", className)}
      {...props}
    >
      {prefix ? <span className="opacity-75 mr-0.5">{prefix}</span> : null}
      <span>{formatted}</span>
      {suffix ? <span className="opacity-75 ml-0.5">{suffix}</span> : null}
    </span>
  );
}
