/**
 * @registry
 * name="questionnaire"
 * type="block"
 * title="Questionnaire"
 * description="Multi-step numbered 01→04 Swiss architectural wizard with progress step bar, single-choice cards, and live summary receipt."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface QuestionStep {
  id: string;
  question: string;
  options: string[];
}

export interface QuestionnaireProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: QuestionStep[];
  title?: string;
}

const DEFAULT_STEPS: QuestionStep[] = [
  {
    id: "movement",
    question: "Select your primary graphic movement",
    options: ["Swiss International", "Bauhaus Dessau", "Neo-Brutalism", "High-Density TUI"],
  },
  {
    id: "dist",
    question: "Choose distribution channel",
    options: ["Standalone npm (forma-ui)", "shadcn Registry JSON", "Stdio MCP + Skills"],
  },
  {
    id: "locale",
    question: "Target typography locale",
    options: ["Bilingual EN / VI", "English Only", "European DIN Spec"],
  },
  {
    id: "density",
    question: "Default interface density",
    options: ["Compact (TUI)", "Balanced (Standard)", "Exhibition (Editorial)"],
  },
];

export function Questionnaire({
  steps = DEFAULT_STEPS,
  title = "ARCHITECTURE SPEC WIZARD",
  className,
  ...props
}: QuestionnaireProps) {
  const { playSound } = useForma();
  const [stepIdx, setStepIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const step = steps[stepIdx];
  const currentAnswer = step ? answers[step.id] : undefined;

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em]">
        <span>{title}</span>
        <span className="forma-tabular text-[var(--forma-accent)]">
          {submitted
            ? "COMPLETE"
            : `${String(stepIdx + 1).padStart(2, "0")} → ${String(steps.length).padStart(2, "0")}`}
        </span>
      </div>

      <div className="grid gap-1 px-4 pt-3" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => (
          <div
            key={s.id}
            className={cn(
              "h-1.5",
              submitted || i <= stepIdx
                ? "bg-[var(--forma-accent)]"
                : "bg-[var(--forma-border-subtle)]",
            )}
          />
        ))}
      </div>

      <div className="p-4">
        {submitted ? (
          <div className="flex flex-col gap-3">
            <div className="forma-display text-lg font-bold text-[var(--forma-fg)]">
              Specification Receipt Ready
            </div>
            <dl className="divide-y divide-[var(--forma-border-subtle)] border border-[var(--forma-border)] bg-[var(--forma-bg)] forma-mono text-xs">
              {steps.map((s, idx) => (
                <div key={s.id} className="flex justify-between gap-3 px-3 py-2">
                  <dt className="text-[var(--forma-muted)]">
                    0{idx + 1} · {s.id.toUpperCase()}
                  </dt>
                  <dd className="font-bold text-[var(--forma-fg)]">
                    {answers[s.id] ?? s.options[0]}
                  </dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => {
                playSound("keyClick");
                setSubmitted(false);
                setStepIdx(0);
              }}
              className="forma-interactive forma-mono self-start bg-[var(--forma-surface-alt)] px-3 py-1.5 text-[11px] font-bold uppercase"
            >
              ↻ RESTART WIZARD
            </button>
          </div>
        ) : step ? (
          <div className="flex flex-col gap-3">
            <h4 className="forma-display text-base font-bold text-[var(--forma-fg)]">
              {step.question}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {step.options.map((opt) => {
                const isSel = currentAnswer === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      playSound("keyClick");
                      setAnswers((prev) => ({ ...prev, [step.id]: opt }));
                    }}
                    className={cn(
                      "forma-interactive forma-mono px-3 py-2.5 text-left text-xs font-bold",
                      isSel
                        ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                        : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
                    )}
                  >
                    {isSel ? "■ " : "□ "}
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[var(--forma-border-subtle)]">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-3 py-1.5 text-[11px] font-bold uppercase disabled:opacity-40"
              >
                ← BACK
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound("confirm");
                  if (stepIdx < steps.length - 1) {
                    setStepIdx((i) => i + 1);
                  } else {
                    setSubmitted(true);
                  }
                }}
                className="forma-interactive forma-mono bg-[var(--forma-accent)] px-4 py-1.5 text-[11px] font-bold uppercase text-[var(--forma-accent-fg)]"
              >
                {stepIdx < steps.length - 1 ? "NEXT →" : "FINISH ✓"}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
