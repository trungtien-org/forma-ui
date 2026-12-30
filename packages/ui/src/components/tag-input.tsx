/**
 * @registry
 * name="tag-input"
 * type="ui"
 * title="TagInput"
 * description="Keyboard-driven structured tag token editor with Enter/comma commit, duplicate guard, and backspace removal."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface TagInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
}

export function TagInput({
  value,
  defaultValue = ["swiss-grid", "react-19", "tui"],
  onChange,
  placeholder = "Add tag + Enter…",
  maxTags = 12,
  className,
  ...props
}: TagInputProps) {
  const { playSound } = useForma();
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");
  const tags = value !== undefined ? value : internal;

  const setTags = (next: string[]) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean || tags.includes(clean) || tags.length >= maxTags) return;
    playSound("keyClick");
    setTags([...tags, clean]);
    setDraft("");
  };

  const removeTag = (tag: string) => {
    playSound("keyClick");
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div
      className={cn(
        "forma-inset flex min-h-[42px] flex-wrap items-center gap-1.5 bg-[var(--forma-surface)] px-2.5 py-1.5 focus-within:outline-2 focus-within:outline-[var(--forma-accent)]",
        className,
      )}
      {...props}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="forma-mono inline-flex items-center gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
        >
          <span>{tag}</span>
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            onClick={() => removeTag(tag)}
            className="cursor-pointer text-[var(--forma-accent)] hover:text-[var(--forma-danger)]"
          >
            ×
          </button>
        </span>
      ))}
      <input
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addTag(draft);
          } else if (e.key === "Backspace" && !draft && tags.length > 0) {
            removeTag(tags[tags.length - 1]);
          }
        }}
        placeholder={tags.length < maxTags ? placeholder : "MAX TAGS"}
        disabled={tags.length >= maxTags}
        className="forma-mono min-w-[110px] flex-1 bg-transparent text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
      />
    </div>
  );
}
