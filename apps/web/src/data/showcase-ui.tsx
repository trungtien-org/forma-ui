import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ActionButton,
  Alert,
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
  AnimatedNumber,
  AnnouncementBar,
  Avatar,
  AvatarGroup,
  Badge,
  BauhausTriadIcon,
  Breadcrumbs,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  Checkbox,
  RailwayClockIcon,
  CodeBlock,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  CopyField,
  Countdown,
  DatePicker,
  Dialog,
  DialogContent,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  FileDropzone,
  FormaProvider,
  FormField,
  GeometricRating,
  GridMeter,
  ColumnsIcon,
  HoldButton,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  IconButton,
  IndexCallout,
  InlineEdit,
  Input,
  InputAddon,
  InputGroup,
  InputGroupControl,
  Kbd,
  Label,
  NumberStepper,
  OtpInput,
  Pagination,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioItem,
  Resizable,
  ScrollArea,
  SecretField,
  SegmentedControl,
  Select,
  Separator,
  Sheet,
  SheetContent,
  SheetTrigger,
  Skeleton,
  Slider,
  Spinner,
  SplitFlapIcon,
  SplitPane,
  StatusDot,
  SteppedSparkline,
  SwissCrossIcon,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TagInput,
  TerminalIcon,
  Textarea,
  ToastStack,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  useFormaToast,
  writeClipboardText,
} from "@trungtien-org/forma-ui";
import type { ShowcaseItem } from "./types";

function SliderDemo() {
  const [v, setV] = React.useState(68);
  return (
    <Slider
      label="GRID TENSION"
      value={v}
      onValueChange={(next) => setV(Array.isArray(next) ? next[0] : next)}
      min={0}
      max={100}
    />
  );
}

function SelectDemo() {
  const [v, setV] = React.useState("zrh");
  return (
    <Select
      aria-label="Select hub"
      value={v}
      onValueChange={setV}
      options={[
        { value: "zrh", label: "Zürich HB", meta: "EU-C" },
        { value: "sgn", label: "Saigon Edge", meta: "AP-S" },
        { value: "tyo", label: "Tokyo Mesh", meta: "AP-E" },
      ]}
    />
  );
}

function PaginationDemo() {
  const [p, setP] = React.useState(2);
  return <Pagination page={p} totalPages={5} onPageChange={setP} />;
}

function AnimatedNumberDemo() {
  const [val, setVal] = React.useState(119);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <AnimatedNumber
        value={val}
        prefix="#"
        suffix=" ITEMS"
        className="text-3xl font-bold text-[var(--forma-fg)]"
      />
      <div className="flex gap-1.5">
        <Button size="sm" variant="outline" onClick={() => setVal((n) => n + 12)}>
          +12
        </Button>
        <Button size="sm" variant="primary" onClick={() => setVal(119)}>
          Reset (119)
        </Button>
      </div>
    </div>
  );
}

function ToastDemo() {
  const { toasts, push, dismiss } = useFormaToast();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        size="sm"
        variant="primary"
        onClick={() =>
          push({
            title: "Registry Verified",
            description: "119/119 items live in showcase",
            tone: "success",
          })
        }
      >
        Fire Success Toast
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          push({
            title: "SBB Hold 1.5s",
            description: "Clock impulse synced at 12:00",
            tone: "info",
          })
        }
      >
        Fire Info Toast
      </Button>
      <ToastStack items={toasts} onDismiss={dismiss} />
    </div>
  );
}

function FormaProviderScopedDemo() {
  const [bauhausClicks, setBauhausClicks] = React.useState(0);
  const [tuiClicks, setTuiClicks] = React.useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <FormaProvider target="self" theme="bauhaus" mode="light">
        <div className="forma-frame p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Badge variant="accent">SCOPED BAUHAUS</Badge>
            <span className="forma-mono text-[11px]">{bauhausClicks}×</span>
          </div>
          <Button size="sm" onClick={() => setBauhausClicks((n) => n + 1)}>
            Execute
          </Button>
        </div>
      </FormaProvider>
      <FormaProvider target="self" theme="tui" mode="dark">
        <div className="forma-frame p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Badge variant="accent">SCOPED TUI DARK</Badge>
            <span className="forma-mono text-[11px]">{tuiClicks}×</span>
          </div>
          <Button size="sm" onClick={() => setTuiClicks((n) => n + 1)}>
            Execute
          </Button>
        </div>
      </FormaProvider>
    </div>
  );
}

function escapeDemoXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function downloadLocalSvg(filename: string, svgMarkup: string): { ok: boolean; bytes: number } {
  try {
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return { ok: true, bytes: svgMarkup.length };
  } catch {
    return { ok: false, bytes: 0 };
  }
}

function ButtonDemo() {
  const [items, setItems] = React.useState<string[]>(["01 · Swiss Sheet", "02 · Bauhaus Plate"]);
  const [compact, setCompact] = React.useState(false);
  const [showGrid, setShowGrid] = React.useState(false);
  const [accentIdx, setAccentIdx] = React.useState(0);
  const tags = ["DIN A2", "12-COL", "4PX BASE"];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          onClick={() =>
            setItems((prev) => [
              ...prev,
              `${String(prev.length + 1).padStart(2, "0")} · Specimen ${prev.length + 1}`,
            ])
          }
        >
          Primary (+Item)
        </Button>
        <Button variant="secondary" onClick={() => setCompact((v) => !v)}>
          Secondary ({compact ? "Expand" : "Compact"})
        </Button>
        <Button variant="outline" onClick={() => setShowGrid((v) => !v)}>
          Outline ({showGrid ? "Hide Grid" : "Grid"})
        </Button>
        <Button variant="tertiary" onClick={() => setAccentIdx((i) => (i + 1) % tags.length)}>
          Tertiary ({tags[accentIdx]})
        </Button>
        <Button
          variant="danger"
          disabled={items.length === 0}
          onClick={() => setItems((prev) => prev.slice(0, -1))}
        >
          Danger (Remove)
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setItems(["01 · Swiss Sheet", "02 · Bauhaus Plate"]);
            setCompact(false);
            setShowGrid(false);
            setAccentIdx(0);
          }}
        >
          Ghost (Reset)
        </Button>
      </div>

      <div
        data-testid="button-demo-stage"
        data-compact={String(compact)}
        data-grid={String(showGrid)}
        className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-3 flex flex-col gap-2"
        style={
          showGrid
            ? {
                backgroundImage:
                  "linear-gradient(to right, rgba(225,37,27,0.16) 1px, transparent 1px)",
                backgroundSize: "25% 100%",
              }
            : undefined
        }
      >
        <div className="flex items-center justify-between text-xs forma-mono text-[var(--forma-muted)]">
          <span>STAGE ITEMS ({items.length})</span>
          <Badge variant="outline">{tags[accentIdx]}</Badge>
        </div>
        {items.length === 0 ? (
          <div className="forma-mono text-xs text-[var(--forma-muted)]">Stage empty — click Primary (+Item) or Ghost (Reset).</div>
        ) : (
          <ul className={`list-none m-0 p-0 grid ${compact ? "grid-cols-2 gap-1" : "grid-cols-1 gap-1.5"}`}>
            {items.map((label) => (
              <li
                key={label}
                className="forma-mono border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2 py-1 text-xs text-[var(--forma-fg)]"
              >
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function HoldButtonDemo() {
  const INITIAL_CACHE = ["cache-zrh.json", "cache-bsl.json", "cache-sgn.json"];
  const [cacheItems, setCacheItems] = React.useState<string[]>(INITIAL_CACHE);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <HoldButton
          durationMs={700}
          disabled={cacheItems.length === 0}
          onConfirm={() => setCacheItems([])}
        >
          HOLD 0.7s TO PURGE ({cacheItems.length})
        </HoldButton>
        {cacheItems.length === 0 ? (
          <Button size="sm" variant="outline" onClick={() => setCacheItems(INITIAL_CACHE)}>
            Restore 3 demo items
          </Button>
        ) : (
          <span className="forma-mono text-xs text-[var(--forma-muted)]">
            Press &amp; hold mouse/touch or Space
          </span>
        )}
      </div>
      <div
        data-testid="hold-demo-cache"
        className="flex flex-wrap gap-1.5 forma-mono text-xs"
      >
        {cacheItems.length === 0 ? (
          <span className="text-[var(--forma-success)] font-semibold">✓ Demo cache purged (0 items)</span>
        ) : (
          cacheItems.map((f) => (
            <span
              key={f}
              className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2 py-0.5 text-[var(--forma-fg)]"
            >
              {f}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

function IconButtonDemo() {
  const [tool, setTool] = React.useState<"grid" | "terminal" | "cross">("grid");
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <IconButton
          label="Grid view"
          aria-pressed={tool === "grid"}
          variant={tool === "grid" ? "primary" : "outline"}
          onClick={() => setTool("grid")}
        >
          <ColumnsIcon size={16} />
        </IconButton>
        <IconButton
          label="Terminal view"
          aria-pressed={tool === "terminal"}
          variant={tool === "terminal" ? "primary" : "outline"}
          onClick={() => setTool("terminal")}
        >
          <TerminalIcon size={16} />
        </IconButton>
        <IconButton
          label="Emblem view"
          aria-pressed={tool === "cross"}
          variant={tool === "cross" ? "primary" : "outline"}
          onClick={() => setTool("cross")}
        >
          <SwissCrossIcon size={16} />
        </IconButton>
      </div>
      <div className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-3 text-xs">
        {tool === "grid" ? (
          <div className="grid grid-cols-4 gap-1.5 forma-mono text-center">
            {["C1", "C2", "C3", "C4"].map((c) => (
              <div key={c} className="bg-[var(--forma-surface-alt)] py-1.5 font-semibold">{c}</div>
            ))}
          </div>
        ) : tool === "terminal" ? (
          <div className="forma-mono text-[var(--forma-fg)]">$ forma inspect --cols 12 --unit 4px</div>
        ) : (
          <div className="flex items-center justify-center gap-2 forma-mono font-bold text-[var(--forma-accent)]">
            <SwissCrossIcon size={16} />
            <span>SWISS REGISTRATION MARK</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ToggleGroupDemo() {
  const [val, setVal] = React.useState<string[]>(["grid"]);
  const mode = val[0] ?? "grid";
  const rows = [
    { code: "01", name: "Swiss Grid", ratio: "1:1.414" },
    { code: "02", name: "Bauhaus", ratio: "Triad" },
    { code: "03", name: "Terminal TUI", ratio: "Mono" },
  ];
  return (
    <div className="flex flex-col gap-3">
      <ToggleGroup value={val} onValueChange={(next) => setVal(next.length ? next : ["grid"])}>
        <ToggleGroupItem value="grid">GRID</ToggleGroupItem>
        <ToggleGroupItem value="list">LIST</ToggleGroupItem>
        <ToggleGroupItem value="tui">TUI</ToggleGroupItem>
      </ToggleGroup>
      <div
        className={
          mode === "grid"
            ? "grid grid-cols-3 gap-2"
            : "flex flex-col gap-1"
        }
      >
        {rows.map((r) => (
          <div
            key={r.code}
            className={
              mode === "tui"
                ? "forma-mono border border-dashed border-[var(--forma-border)] bg-[var(--forma-bg)] px-2.5 py-1 text-xs flex justify-between"
                : "border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-2 text-xs flex justify-between gap-2"
            }
          >
            <span className="font-semibold">{mode === "tui" ? `[${r.code}] ${r.name}` : r.name}</span>
            <span className="forma-mono text-[var(--forma-muted)]">{r.ratio}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormFieldValidationDemo() {
  const [slug, setSlug] = React.useState("forma-studio");
  const [error, setError] = React.useState<string | undefined>(undefined);
  const [saved, setSaved] = React.useState<string | null>(null);

  const validate = (val: string) => {
    if (!val.trim()) return "Workspace slug is required.";
    if (!/^[a-z0-9-]+$/.test(val)) return "Use lowercase letters, numbers, and hyphens only.";
    return undefined;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(slug);
    setError(err);
    if (!err) {
      setSaved(slug);
    } else {
      setSaved(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <FormField
        index="01"
        label="Registry Namespace (Local Demo)"
        required
        error={error}
        hint={!error ? "Lowercase kebab-case (try typing spaces or uppercase to test error)" : undefined}
      >
        <Input
          value={slug}
          onChange={(e) => {
            const next = e.target.value;
            setSlug(next);
            setError(validate(next));
          }}
          aria-label="Registry namespace"
        />
      </FormField>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" size="sm" variant="primary">
          Validate &amp; Save
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => {
            setSlug("forma-studio");
            setError(undefined);
            setSaved(null);
          }}
        >
          Reset
        </Button>
        {saved ? (
          <span role="status" className="forma-mono text-xs font-semibold text-[var(--forma-success)]">
            ✓ Local demo saved: {saved}
          </span>
        ) : null}
      </div>
    </form>
  );
}

function RadioGroupDemo() {
  const [ratio, setRatio] = React.useState("din");
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <RadioGroup value={ratio} onValueChange={(v) => setRatio(String(v))}>
        <RadioItem value="din" label="DIN ISO 216 (1 : 1.414)" description="Swiss poster ratio" />
        <RadioItem value="phi" label="Golden Section (1 : 1.618)" description="Harmonic balance" />
      </RadioGroup>
      <div
        className="border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] flex items-center justify-center forma-mono text-[11px] font-bold text-[var(--forma-fg)] w-24 transition-all"
        style={{ aspectRatio: ratio === "din" ? "1 / 1.414" : "1 / 1.618" }}
      >
        {ratio === "din" ? "1 : 1.414" : "1 : 1.618"}
      </div>
    </div>
  );
}

function AnnouncementBarDemo() {
  const [visible, setVisible] = React.useState(true);
  const [expanded, setExpanded] = React.useState(false);
  if (!visible) {
    return (
      <div className="flex items-center justify-between gap-2 forma-mono text-xs text-[var(--forma-muted)]">
        <span>Announcement dismissed locally.</span>
        <Button size="sm" variant="outline" onClick={() => setVisible(true)}>
          Restore Bar
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      <AnnouncementBar
        code="V2.4"
        message="Forma UI v2.4 ships 119 Swiss/Bauhaus/TUI items."
        ctaLabel={expanded ? "Hide Note" : "Release Note"}
        onCtaClick={() => setExpanded((v) => !v)}
        onDismiss={() => setVisible(false)}
      />
      {expanded ? (
        <div className="forma-mono text-xs text-[var(--forma-muted)] px-1">
          Includes TypeScale, LayoutRuler, and 119/119 static pre-rendered docs routes.
        </div>
      ) : null}
    </div>
  );
}

function ProgressDemo() {
  const [pct, setPct] = React.useState(75);
  return (
    <div className="flex flex-col gap-3">
      <Progress label="REGISTRY COVERAGE" value={pct} segmented />
      <div className="flex flex-wrap gap-1.5">
        <Button size="sm" variant="outline" onClick={() => setPct((v) => Math.max(0, v - 15))}>
          -15%
        </Button>
        <Button size="sm" variant="outline" onClick={() => setPct((v) => Math.min(100, v + 15))}>
          +15%
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setPct(75)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

function BreadcrumbsDemo() {
  const full = ["FORMA", "CATALOG", "119 ITEMS"];
  const [depth, setDepth] = React.useState(3);
  return (
    <div className="flex flex-col gap-2">
      <Breadcrumbs
        items={full.slice(0, depth).map((label, idx) => ({
          label,
          onClick: idx < depth - 1 ? () => setDepth(idx + 1) : undefined,
        }))}
      />
      {depth < full.length ? (
        <button
          type="button"
          onClick={() => setDepth(full.length)}
          className="forma-mono w-fit cursor-pointer text-xs font-semibold text-[var(--forma-accent)] hover:underline"
        >
          Reset full trail
        </button>
      ) : null}
    </div>
  );
}

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  const [note, setNote] = React.useState("Zürich Grid");
  const [savedNote, setSavedNote] = React.useState("Zürich Grid");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button size="sm" variant="primary" />}>
          Open Dialog
        </DialogTrigger>
        <DialogContent
          index="MODAL · 01"
          title="Edit Specimen Title (Local Demo)"
          description="Built on @base-ui/react/dialog with Escape dismiss and focus restoration."
        >
          <div className="flex flex-col gap-3">
            <Input
              aria-label="Dialog specimen title"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button size="sm" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  setSavedNote(note.trim() || "Zürich Grid");
                  setOpen(false);
                }}
              >
                Save Locally
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <span className="forma-mono text-xs text-[var(--forma-muted)]" data-testid="dialog-demo-status">
        Saved: <strong className="text-[var(--forma-fg)]">{savedNote}</strong>
      </span>
    </div>
  );
}

function AlertDialogDemo() {
  const [accentHex, setAccentHex] = React.useState("#1d4ed8");
  const isModified = accentHex !== "#e1251b";
  return (
    <div className="flex flex-col gap-3">
      <div
        data-testid="alert-dialog-token-box"
        data-token-value={accentHex}
        className="flex flex-wrap items-center justify-between gap-2 border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-3 py-2 text-xs forma-mono"
      >
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 border border-[var(--forma-border)]"
            style={{ backgroundColor: accentHex }}
          />
          <span>--demo-accent: {accentHex}</span>
        </span>
        <Badge variant={isModified ? "accent" : "outline"}>
          {isModified ? "MODIFIED" : "DEFAULT"}
        </Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <AlertDialog>
          <AlertDialogTrigger render={<Button size="sm" variant="danger" disabled={!isModified} />}>
            Reset Token
          </AlertDialogTrigger>
          <AlertDialogContent
            title="Reset demo accent token? (Local Demo)"
            description="Restores --demo-accent from #1d4ed8 back to the default Swiss Signal Red #e1251b."
            onConfirm={() => setAccentHex("#e1251b")}
          />
        </AlertDialog>
        {!isModified ? (
          <Button size="sm" variant="outline" onClick={() => setAccentHex("#1d4ed8")}>
            Modify Token (#1d4ed8)
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function DropdownMenuDemo() {
  const [stageTitle, setStageTitle] = React.useState("Zürich Grid 01");
  const [gridOn, setGridOn] = React.useState(false);
  const [exportNote, setExportNote] = React.useState<{ ok: boolean; text: string } | null>(null);

  const handleExportSvg = () => {
    const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" width="420" height="297">\n  <rect width="420" height="297" fill="#ffffff"/>\n  <rect x="16" y="16" width="388" height="265" fill="none" stroke="#111111" stroke-width="2"/>\n  <text x="32" y="64" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#e1251b">DIN SPECIMEN · GRID ${gridOn ? "ON" : "OFF"}</text>\n  <text x="32" y="132" font-family="Space Grotesk, Be Vietnam Pro, sans-serif" font-size="30" font-weight="700" fill="#0e0e0e">${escapeDemoXml(stageTitle)}</text>\n</svg>`;
    const res = downloadLocalSvg("forma-dropdown-specimen.svg", svg);
    setExportNote(
      res.ok
        ? { ok: true, text: `Exported forma-dropdown-specimen.svg (${res.bytes} bytes)` }
        : { ok: false, text: "Export failed in this browser." },
    );
  };

  const handleReset = () => {
    setStageTitle("Zürich Grid 01");
    setGridOn(false);
    setExportNote(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Input
          aria-label="Dropdown stage title"
          value={stageTitle}
          onChange={(e) => setStageTitle(e.target.value)}
          className="max-w-[220px]"
        />
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button size="sm" variant="outline" />}>
            Stage Actions ▾
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={handleExportSvg}>
              Export DIN SVG
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setGridOn((g) => !g)}>
              {gridOn ? "Hide 12-Col Grid" : "Toggle 12-Col Grid"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem danger onClick={handleReset}>
              Reset Stage
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Real mini specimen stage modified directly by menu actions */}
      <div
        data-testid="dropdown-stage"
        data-grid-active={String(gridOn)}
        className="border border-[var(--forma-border)] bg-[var(--forma-surface)] p-4 flex flex-col gap-1.5"
        style={
          gridOn
            ? {
                backgroundImage:
                  "linear-gradient(to right, rgba(225,37,27,0.22) 1px, transparent 1px)",
                backgroundSize: "calc(100% / 12) 100%",
              }
            : undefined
        }
      >
        <div className="flex items-center justify-between forma-mono text-[11px]">
          <span className="font-bold text-[var(--forma-accent)]">SPECIMEN STAGE</span>
          <span className="text-[var(--forma-muted)]">GRID: {gridOn ? "12-COL ON" : "OFF"}</span>
        </div>
        <div className="forma-display text-lg font-bold text-[var(--forma-fg)]">
          {stageTitle || "Zürich Grid 01"}
        </div>
      </div>

      {exportNote ? (
        <div
          data-testid="dropdown-export-status"
          role={exportNote.ok ? "status" : "alert"}
          className={`forma-mono text-xs font-semibold ${exportNote.ok ? "text-[var(--forma-success)]" : "text-[var(--forma-danger)]"}`}
        >
          {exportNote.ok ? "✓ " : "! "}
          {exportNote.text}
        </div>
      ) : null}
    </div>
  );
}

function ContextMenuDemo() {
  const SPECIMENS = [
    { id: "01", label: "01 · Swiss Raster", jsx: `<SwissGridSystem columns={12} code="01 · SWISS" />` },
    { id: "02", label: "02 · Bauhaus Triad", jsx: `<BauhausBadgeMatrix cells={triadCells} />` },
  ];
  const [selectedId, setSelectedId] = React.useState<string | null>("01");
  const [gridOn, setGridOn] = React.useState(false);
  const [copyState, setCopyState] = React.useState<{ kind: "idle" | "ok" | "error"; msg: string }>({
    kind: "idle",
    msg: "",
  });
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const selectedItem = SPECIMENS.find((s) => s.id === selectedId) ?? null;

  const handleCopySelected = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (!selectedItem) {
      setCopyState({ kind: "error", msg: "Select a specimen first before copying JSX." });
      return;
    }
    const ok = await writeClipboardText(selectedItem.jsx);
    if (!ok) {
      setCopyState({ kind: "error", msg: "Clipboard unavailable — select JSX manually or retry." });
      return;
    }
    setCopyState({ kind: "ok", msg: `Copied JSX for ${selectedItem.label}` });
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopyState({ kind: "idle", msg: "" });
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger>
          <div
            tabIndex={0}
            data-testid="context-stage"
            data-grid-active={String(gridOn)}
            data-selected-item={selectedId ?? "none"}
            className="cursor-context-menu border border-dashed border-[var(--forma-border)] bg-[var(--forma-surface)] p-4 flex flex-col gap-2.5 focus-visible:outline-2 focus-visible:outline-[var(--forma-focus-ring)]"
            style={
              gridOn
                ? {
                    backgroundImage:
                      "linear-gradient(to right, rgba(225,37,27,0.2) 1px, transparent 1px)",
                    backgroundSize: "calc(100% / 12) 100%",
                  }
                : undefined
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2 forma-mono text-[11px] text-[var(--forma-muted)]">
              <span>RIGHT-CLICK OR SHIFT+F10 FOR MENU</span>
              <span>GRID: {gridOn ? "ON" : "OFF"} · SEL: {selectedId ?? "NONE"}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SPECIMENS.map((item) => {
                const isSel = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSel}
                    onClick={() => setSelectedId(item.id)}
                    className={
                      isSel
                        ? "cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-accent)] px-3 py-2 text-left forma-mono text-xs font-bold text-[var(--forma-accent-fg)]"
                        : "cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-3 py-2 text-left forma-mono text-xs font-medium text-[var(--forma-fg)]"
                    }
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={handleCopySelected}>
            Copy Selected JSX
          </ContextMenuItem>
          <ContextMenuItem onClick={() => setGridOn((g) => !g)}>
            {gridOn ? "Hide Grid Overlay" : "Toggle Grid Overlay"}
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem danger onClick={() => setSelectedId(null)}>
            Clear Selection
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      {/* Mobile/touch accessible mirror actions so touch users can also trigger without right-click */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Button size="sm" variant="outline" onClick={handleCopySelected}>
          Copy JSX
        </Button>
        <Button size="sm" variant="outline" onClick={() => setGridOn((g) => !g)}>
          {gridOn ? "Hide Grid" : "Toggle Grid"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setSelectedId(null)}>
          Clear Selection
        </Button>
      </div>

      {copyState.kind !== "idle" ? (
        <div
          data-testid="context-copy-status"
          role={copyState.kind === "error" ? "alert" : "status"}
          className={`forma-mono text-xs font-semibold ${copyState.kind === "error" ? "text-[var(--forma-danger)]" : "text-[var(--forma-success)]"}`}
        >
          {copyState.kind === "error" ? "! " : "✓ "}
          {copyState.msg}
        </div>
      ) : null}
    </div>
  );
}

function EmptyStateDemo() {
  const [restored, setRestored] = React.useState(false);
  if (restored) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--forma-border-subtle)] p-4">
        <span className="forma-mono text-xs text-[var(--forma-fg)]">
          ✓ Restored 3 sample specimens (Swiss, Bauhaus, TUI)
        </span>
        <Button size="sm" variant="outline" onClick={() => setRestored(false)}>
          Simulate Empty
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <EmptyState
        index="00 / EMPTY"
        title="No matching specimens"
        description="Clear your active search query or broaden the movement filter."
        action={<Button size="sm" onClick={() => setRestored(true)}>Reset Filters</Button>}
        secondaryAction={<Button size="sm" variant="outline" onClick={() => setRestored(true)}>Browse All</Button>}
      />
    </div>
  );
}

function SwitchCheckboxDemo({ kind }: { kind: "checkbox" | "switch" }) {
  const [checked, setChecked] = React.useState(true);
  if (kind === "checkbox") {
    return (
      <Checkbox
        checked={checked}
        onCheckedChange={setChecked}
        label="Snap components to 12-column Swiss raster"
      />
    );
  }
  return (
    <Switch
      checked={checked}
      onCheckedChange={setChecked}
      label="Enforce WCAG AAA high-contrast tokens"
    />
  );
}

export const SHOWCASE_UI_ITEMS: ShowcaseItem[] = [
  // Foundation (3)
  {
    slug: "forma-styles",
    kind: "style",
    category: "foundation",
    title: "Forma Styles & Tokens",
    descriptionEn: "Core --forma-* CSS variables, 5 visual movements (swiss, bauhaus, brutal, tui, poster) × Light/Dark, and 12-column grid overlay.",
    descriptionVi: "Biến CSS lõi --forma-*, 5 trường phái × Sáng/Tối và lớp phủ lưới 12 cột Thụy Sĩ.",
    jsx: `import "forma-ui/styles.css";\n\n<div className="forma-frame p-4">Swiss Surface</div>`,
    render: () => (
      <div className="grid grid-cols-3 gap-2 forma-mono text-[11px] font-bold">
        <div className="forma-frame p-3 bg-[var(--forma-surface)]">.forma-frame</div>
        <div className="forma-panel p-3">.forma-panel</div>
        <div className="forma-inset p-3">.forma-inset</div>
      </div>
    ),
  },
  {
    slug: "forma-provider",
    kind: "ui",
    category: "foundation",
    title: "FormaProvider",
    descriptionEn: "Theme, mode, density, grid overlay & Web Audio acoustics provider supporting both global root and scoped target='self' previews.",
    descriptionVi: "Provider quản lý trường phái, chế độ sáng/tối, mật độ, lưới và âm thanh cơ khí (hỗ trợ cô lập target='self').",
    jsx: `<FormaProvider target="self" theme="bauhaus" mode="light">\n  <Button>Scoped Bauhaus Stage</Button>\n</FormaProvider>`,
    render: () => <FormaProviderScopedDemo />,
  },
  {
    slug: "forma-icons",
    kind: "ui",
    category: "foundation",
    title: "Forma Geometric Icons (48)",
    descriptionEn: "48 mathematical 24×24 Swiss vector icons with crisp square-cap strokes (2px optical grid).",
    descriptionVi: "48 biểu tượng vector 24×24 chuẩn hình học Thụy Sĩ nét vuông sắc cạnh.",
    jsx: `import { SwissCrossIcon, BauhausTriadIcon, RailwayClockIcon } from "forma-ui/icons";`,
    render: () => (
      <div className="flex flex-wrap items-center gap-3 text-[var(--forma-fg)]">
        {[
          SwissCrossIcon,
          ColumnsIcon,
          BauhausTriadIcon,
          RailwayClockIcon,
          SplitFlapIcon,
          TerminalIcon,
        ].map((Icon, i) => (
          <span
            key={i}
            className="forma-panel flex h-10 w-10 items-center justify-center"
          >
            <Icon size={20} />
          </span>
        ))}
        <Badge variant="outline">48 VECTOR ICONS</Badge>
      </div>
    ),
  },

  // Actions & Triggers
  {
    slug: "button",
    kind: "ui",
    category: "actions",
    title: "Button",
    descriptionEn: "Theme-adaptive geometric action button with shortcut badge and tactile press physics.",
    descriptionVi: "Nút hành động hình học kèm phím tắt TUI và phản hồi nhấn vật lý.",
    jsx: `<Button variant="primary" shortcut="↵">Execute</Button>\n<Button variant="outline">Cancel</Button>`,
    render: () => <ButtonDemo />,
  },
  {
    slug: "action-button",
    kind: "ui",
    category: "actions",
    title: "ActionButton",
    descriptionEn: "Stateful button stepping through idle → loading → success/error with mechanical acoustics.",
    descriptionVi: "Nút trạng thái tự chuyển idle → loading → success/error kèm âm thanh cơ khí.",
    jsx: `<ActionButton onAction={async () => await deploy()}>Deploy Registry</ActionButton>`,
    render: () => (
      <div className="flex flex-wrap gap-2">
        <ActionButton
          onAction={() => new Promise((r) => window.setTimeout(r, 650))}
        >
          Deploy Build
        </ActionButton>
        <ActionButton
          variant="outline"
          onAction={() =>
            new Promise((_, rej) => window.setTimeout(() => rej(new Error("x")), 500))
          }
        >
          Simulate Error
        </ActionButton>
      </div>
    ),
  },
  {
    slug: "hold-button",
    kind: "ui",
    category: "actions",
    title: "HoldButton",
    descriptionEn: "Press-and-hold confirmation button with linear solid fill progress for destructive operations.",
    descriptionVi: "Nút giữ để xác nhận với thanh lấp đầy hình học tuyến tính cho thao tác quan trọng.",
    jsx: `<HoldButton durationMs={1000} onConfirm={() => purge()}>HOLD TO PURGE</HoldButton>`,
    render: () => <HoldButtonDemo />,
  },
  {
    slug: "icon-button",
    kind: "ui",
    category: "actions",
    title: "IconButton",
    descriptionEn: "Square architectural icon-only control with required accessible label.",
    descriptionVi: "Nút biểu tượng vuông chuẩn tiếp cận cho thanh công cụ kỹ thuật.",
    jsx: `<IconButton label="Grid"><ColumnsIcon size={16} /></IconButton>`,
    render: () => <IconButtonDemo />,
  },
  {
    slug: "toggle-group",
    kind: "ui",
    category: "actions",
    title: "ToggleGroup",
    descriptionEn: "Segmented mathematical toggle bar built on @base-ui/react/toggle-group.",
    descriptionVi: "Thanh nút chọn phân đoạn xây dựng trên @base-ui/react/toggle-group.",
    jsx: `<ToggleGroup defaultValue={["grid"]}>\n  <ToggleGroupItem value="grid">GRID</ToggleGroupItem>\n  <ToggleGroupItem value="list">LIST</ToggleGroupItem>\n</ToggleGroup>`,
    render: () => <ToggleGroupDemo />,
  },

  // Forms & Inputs
  {
    slug: "input",
    kind: "ui",
    category: "inputs",
    title: "Input",
    descriptionEn: "Crisp zero-bloat text input locked to Forma control height and focus ring.",
    descriptionVi: "Ô nhập liệu sắc nét khóa theo chiều cao chuẩn lưới Forma.",
    jsx: `<Input placeholder="Enter Zürich station code…" />`,
    render: () => (
      <Input defaultValue="Hệ thống Lưới Thụy Sĩ · ZRH-01" aria-label="Sample input" />
    ),
  },
  {
    slug: "input-group",
    kind: "ui",
    category: "inputs",
    title: "InputGroup",
    descriptionEn: "Composite input with monospace prefix and suffix addons on a shared hairline border.",
    descriptionVi: "Ô nhập kết hợp tiền tố/hậu tố monospace trên cùng khung viền sắc nét.",
    jsx: `<InputGroup>\n  <InputAddon position="start">HTTPS://</InputAddon>\n  <InputGroupControl defaultValue="trungtien-org.github.io/forma-ui" />\n  <InputAddon position="end">.JSON</InputAddon>\n</InputGroup>`,
    render: () => (
      <InputGroup>
        <InputAddon position="start">HTTPS://</InputAddon>
        <InputGroupControl
          aria-label="Registry endpoint"
          defaultValue="forma-ui.swiss/r/registry"
        />
        <InputAddon position="end">.JSON</InputAddon>
      </InputGroup>
    ),
  },
  {
    slug: "textarea",
    kind: "ui",
    category: "inputs",
    title: "Textarea",
    descriptionEn: "Multi-line editorial text input calibrated for Vietnamese and English body copy.",
    descriptionVi: "Ô nhập văn bản nhiều dòng tối ưu cho tiếng Việt và tiếng Anh.",
    jsx: `<Textarea rows={3} placeholder="Design manifesto…" />`,
    render: () => (
      <Textarea
        rows={2}
        aria-label="Sample textarea"
        defaultValue="12-column mathematical grid with zero bloat and bilingual EN/VI grotesque typography."
      />
    ),
  },
  {
    slug: "label",
    kind: "ui",
    category: "inputs",
    title: "Label",
    descriptionEn: "Indexed uppercase technical form label with Swiss reference code.",
    descriptionVi: "Nhãn biểu mẫu kỹ thuật in hoa kèm mã chỉ mục Thụy Sĩ.",
    jsx: `<Label index="A1" htmlFor="node">CLUSTER NODE</Label>`,
    render: () => (
      <div className="flex flex-wrap gap-4">
        <Label index="A1">STATION CODE</Label>
        <Label index="B2">DIN PROPORTION</Label>
      </div>
    ),
  },
  {
    slug: "form-field",
    kind: "ui",
    category: "inputs",
    title: "FormField",
    descriptionEn: "Structured Swiss form row combining indexed Label, required marker, hint, and error state.",
    descriptionVi: "Trường biểu mẫu chuẩn gồm nhãn chỉ mục, dấu bắt buộc, gợi ý và thông báo lỗi.",
    jsx: `<FormField index="01" label="Workspace Slug" required hint="Lowercase kebab-case">\n  <Input defaultValue="forma-studio" />\n</FormField>`,
    render: () => <FormFieldValidationDemo />,
  },
  {
    slug: "otp-input",
    kind: "ui",
    category: "inputs",
    title: "OtpInput",
    descriptionEn: "Six aligned tabular verification cells with auto-advance, paste distribution, and backspace.",
    descriptionVi: "6 ô mã xác thực thẳng tắp tự động chuyển ô và hỗ trợ dán mã.",
    jsx: `<OtpInput length={6} defaultValue="482910" />`,
    render: () => <OtpInput length={6} defaultValue="482910" />,
  },
  {
    slug: "secret-field",
    kind: "ui",
    category: "inputs",
    title: "SecretField",
    descriptionEn: "Masked cryptographic token input with reveal toggle and one-click clipboard copy.",
    descriptionVi: "Ô khóa bí mật hỗ trợ ẩn/hiện và sao chép 1 chạm.",
    jsx: `<SecretField label="MCP API KEY" defaultValue="frm_live_98a7c4e2" />`,
    render: () => <SecretField label="REGISTRY TOKEN" />,
  },
  {
    slug: "tag-input",
    kind: "ui",
    category: "inputs",
    title: "TagInput",
    descriptionEn: "Keyboard-first structured tag token editor with Enter/comma commit and backspace remove.",
    descriptionVi: "Ô nhập thẻ từ khóa bằng Enter/dấu phẩy kèm xóa nhanh bằng Backspace.",
    jsx: `<TagInput defaultValue={["swiss", "bauhaus", "tui"]} />`,
    render: () => <TagInput defaultValue={["swiss", "bauhaus", "tui"]} />,
  },
  {
    slug: "file-dropzone",
    kind: "ui",
    category: "inputs",
    title: "FileDropzone",
    descriptionEn: "Coordinate-grid drag-and-drop file intake zone with removable file queue.",
    descriptionVi: "Ô nạp tệp kéo-thả kẻ lưới tọa độ hiển thị danh sách tệp và dung lượng.",
    jsx: `<FileDropzone accept=".svg,.json,.css" />`,
    render: () => <FileDropzone />,
  },
  {
    slug: "checkbox",
    kind: "ui",
    category: "inputs",
    title: "Checkbox",
    descriptionEn: "Sharp square Base UI checkbox with crisp checkmark geometry.",
    descriptionVi: "Ô chọn vuông sắc gọn xây dựng trên @base-ui/react/checkbox.",
    jsx: `<Checkbox defaultChecked label="Snap to 12-col grid" />`,
    render: () => <SwitchCheckboxDemo kind="checkbox" />,
  },
  {
    slug: "switch",
    kind: "ui",
    category: "inputs",
    title: "Switch",
    descriptionEn: "Mechanical binary toggle switch built on @base-ui/react/switch.",
    descriptionVi: "Công tắc gạt nhị phân cơ khí xây dựng trên @base-ui/react/switch.",
    jsx: `<Switch defaultChecked label="Strict WCAG" />`,
    render: () => <SwitchCheckboxDemo kind="switch" />,
  },
  {
    slug: "radio-group",
    kind: "ui",
    category: "inputs",
    title: "RadioGroup",
    descriptionEn: "Accessible exclusive choice list built on @base-ui/react/radio-group.",
    descriptionVi: "Nhóm chọn đơn chuẩn tiếp cận với mô tả thông số kỹ thuật.",
    jsx: `<RadioGroup defaultValue="din">\n  <RadioItem value="din" label="DIN ISO 216 (1 : 1.414)" />\n  <RadioItem value="phi" label="Golden Section (1 : 1.618)" />\n</RadioGroup>`,
    render: () => <RadioGroupDemo />,
  },
  {
    slug: "slider",
    kind: "ui",
    category: "inputs",
    title: "Slider",
    descriptionEn: "Calibrated geometric range gauge with tabular percentage readout.",
    descriptionVi: "Thanh trượt hiệu chuẩn kỹ thuật kèm chỉ số dạng tabular-nums.",
    jsx: `<Slider label="GRID TENSION" value={68} onValueChange={setValue} />`,
    render: () => <SliderDemo />,
  },
  {
    slug: "select",
    kind: "ui",
    category: "inputs",
    title: "Select",
    descriptionEn: "Accessible dropdown selector with option metadata codes built on @base-ui/react/select.",
    descriptionVi: "Trình chọn danh sách kèm mã vùng metadata xây dựng trên @base-ui/react/select.",
    jsx: `<Select value={region} onValueChange={setRegion} options={[{ value: "zrh", label: "Zürich HB", meta: "EU-C" }]} />`,
    render: () => <SelectDemo />,
  },
  {
    slug: "combobox",
    kind: "ui",
    category: "inputs",
    title: "Combobox",
    descriptionEn: "Keyboard-first searchable selector with live filtering and arrow navigation.",
    descriptionVi: "Bộ chọn có tìm kiếm tức thì hỗ trợ phím mũi tên và Enter.",
    jsx: `<Combobox options={[{ value: "swiss", label: "Swiss International", meta: "1958" }]} />`,
    render: () => (
      <Combobox
        defaultValue="swiss"
        options={[
          { value: "swiss", label: "Swiss International", meta: "1958" },
          { value: "bauhaus", label: "Bauhaus Dessau", meta: "1925" },
          { value: "brutal", label: "Neo-Brutalism", meta: "RAW" },
          { value: "tui", label: "High-Density TUI", meta: "CLI" },
          { value: "poster", label: "Kinetic Poster", meta: "DIN" },
        ]}
      />
    ),
  },
  {
    slug: "calendar",
    kind: "ui",
    category: "inputs",
    title: "Calendar",
    descriptionEn: "Swiss mathematical grid calendar with ISO month header and tabular numerals.",
    descriptionVi: "Lịch lưới toán học Thụy Sĩ chuẩn chữ số rõ ràng và chọn ngày tương tác.",
    jsx: `<Calendar weekStartsOn={1} />`,
    render: () => <Calendar />,
  },
  {
    slug: "date-picker",
    kind: "ui",
    category: "inputs",
    title: "DatePicker",
    descriptionEn: "ISO-8601 date picker pairing Calendar inside an accessible Popover.",
    descriptionVi: "Bộ chọn ngày chuẩn ISO-8601 kết hợp Calendar trong Popover.",
    jsx: `<DatePicker label="RELEASE DATE" />`,
    render: () => <DatePicker label="RELEASE DATE" />,
  },

  // Data Display & Feedback
  {
    slug: "badge",
    kind: "ui",
    category: "display",
    title: "Badge",
    descriptionEn: "High-contrast status and classification pills with optional signal dot.",
    descriptionVi: "Nhãn phân loại và trạng thái độ tương phản cao có chấm tín hiệu.",
    jsx: `<Badge variant="accent" dot>SWISS</Badge>\n<Badge variant="success">PASS</Badge>`,
    render: () => (
      <div className="flex flex-wrap gap-2">
        <Badge variant="accent" dot>SWISS</Badge>
        <Badge variant="secondary">BAUHAUS</Badge>
        <Badge variant="tertiary">BRUTAL</Badge>
        <Badge variant="success">PASS</Badge>
        <Badge variant="warning">HOLD 1.5s</Badge>
        <Badge variant="danger">ALERT</Badge>
      </div>
    ),
  },
  {
    slug: "card",
    kind: "ui",
    category: "display",
    title: "Card",
    descriptionEn: "Architectural container with Swiss index tag, header rule, and structured footer.",
    descriptionVi: "Khung chứa kiến trúc kèm chỉ mục Thụy Sĩ, gạch chân tiêu đề và chân thẻ.",
    jsx: `<Card index="01"><CardHeader><CardTitle>Specimen</CardTitle></CardHeader><CardContent>Body</CardContent></Card>`,
    render: () => (
      <Card index="01">
        <CardHeader>
          <CardTitle>Swiss Grid Module</CardTitle>
          <CardDescription>Zero blur, razor-sharp hairlines.</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-[var(--forma-muted)]">
          Adapts immediately across all 5 visual movements.
        </CardContent>
      </Card>
    ),
  },
  {
    slug: "alert",
    kind: "ui",
    category: "display",
    title: "Alert",
    descriptionEn: "Editorial callout banner with technical code rail and semantic tones.",
    descriptionVi: "Khung thông báo biên tập kèm mã kỹ thuật và phân cấp màu ngữ nghĩa.",
    jsx: `<Alert tone="accent" code="SPEC 04" title="Zero Runtime Bloat">Pure CSS variables.</Alert>`,
    render: () => (
      <Alert tone="accent" code="SPEC 04" title="Zero Pixel Art · Pure Vector">
        All 119 items run cleanly across Light &amp; Dark movements.
      </Alert>
    ),
  },
  {
    slug: "announcement-bar",
    kind: "ui",
    category: "display",
    title: "AnnouncementBar",
    descriptionEn: "Exhibition-grade ticker ribbon with bulletin code, CTA button, and dismiss control.",
    descriptionVi: "Dải băng thông báo kiểu triển lãm kèm nút hành động và nút đóng.",
    jsx: `<AnnouncementBar code="V2.4" message="Forma UI v2.4 — 119 items live!" ctaLabel="Explore" />`,
    render: () => <AnnouncementBarDemo />,
  },
  {
    slug: "animated-number",
    kind: "ui",
    category: "display",
    title: "AnimatedNumber",
    descriptionEn: "Tabular-nums rolling numeric counter with prefix, suffix, and reduced-motion support.",
    descriptionVi: "Con số kỹ thuật tabular-nums chuyển động mượt kèm tiền tố/hậu tố.",
    jsx: `<AnimatedNumber value={117} prefix="#" suffix=" ITEMS" />`,
    render: () => <AnimatedNumberDemo />,
  },
  {
    slug: "countdown",
    kind: "ui",
    category: "display",
    title: "Countdown",
    descriptionEn: "Four-block Solari-inspired countdown timer with tabular digits and center hinge line.",
    descriptionVi: "Bảng đếm ngược 4 khối kiểu Solari với chữ số tabular-nums.",
    jsx: `<Countdown initialSeconds={90125} compact />`,
    render: () => <Countdown initialSeconds={90125} compact />,
  },
  {
    slug: "progress",
    kind: "ui",
    category: "display",
    title: "Progress",
    descriptionEn: "Segmented or continuous architectural progress bar with tabular readout.",
    descriptionVi: "Thanh tiến độ phân đoạn chuẩn lưới kỹ thuật.",
    jsx: `<Progress label="REGISTRY COVERAGE" value={100} segmented />`,
    render: () => <ProgressDemo />,
  },
  {
    slug: "spinner",
    kind: "ui",
    category: "display",
    title: "Spinner",
    descriptionEn: "Geometric Swiss activity indicator in ring, cross, and block variants.",
    descriptionVi: "Biểu tượng tải cơ khí hình học với 3 biến thể khung, dấu thập và khối.",
    jsx: `<Spinner variant="ring" />\n<Spinner variant="cross" />\n<Spinner variant="blocks" />`,
    render: () => (
      <div className="flex items-center gap-6">
        <Spinner variant="ring" />
        <Spinner variant="cross" />
        <Spinner variant="blocks" />
      </div>
    ),
  },
  {
    slug: "skeleton",
    kind: "ui",
    category: "display",
    title: "Skeleton",
    descriptionEn: "Geometric loading placeholder aligned to the 4px Forma baseline rhythm.",
    descriptionVi: "Khung chờ tải hình học căn thẳng hàng theo nhịp lưới 4px.",
    jsx: `<Skeleton className="h-4 w-2/3" />`,
    render: () => (
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    ),
  },
  {
    slug: "avatar",
    kind: "ui",
    category: "display",
    title: "Avatar",
    descriptionEn: "Architectural monogram avatar in square or Bauhaus circle geometry.",
    descriptionVi: "Ảnh đại diện ký tự hình học vuông hoặc tròn Bauhaus.",
    jsx: `<Avatar fallback="JM" size="md" />\n<Avatar fallback="WK" shape="circle" />`,
    render: () => (
      <div className="flex items-center gap-3">
        <Avatar fallback="JM" size="sm" />
        <Avatar fallback="WK" size="md" shape="circle" />
        <Avatar fallback="HB" size="lg" />
      </div>
    ),
  },
  {
    slug: "kbd",
    kind: "ui",
    category: "display",
    title: "Kbd",
    descriptionEn: "Tactile monospace keycap indicator for TUI and keyboard-first apps.",
    descriptionVi: "Phím tắt monospace sắc gọn cho ứng dụng điều khiển bàn phím.",
    jsx: `<Kbd>⌘K</Kbd> <Kbd inverted>J/K</Kbd>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-2">
        <Kbd>⌘K</Kbd>
        <Kbd inverted>J/K</Kbd>
        <Kbd>ESC</Kbd>
        <Kbd>SHIFT+G</Kbd>
      </div>
    ),
  },
  {
    slug: "code-block",
    kind: "ui",
    category: "display",
    title: "CodeBlock",
    descriptionEn: "Monospace snippet panel with optional line numbers, language badge, and copy trigger.",
    descriptionVi: "Khung hiển thị mã nguồn monospace kèm đánh số dòng và nút sao chép.",
    jsx: `<CodeBlock language="bash" code="npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json" />`,
    render: () => (
      <CodeBlock
        language="bash"
        showLineNumbers={false}
        code="npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json"
      />
    ),
  },
  {
    slug: "separator",
    kind: "ui",
    category: "display",
    title: "Separator",
    descriptionEn: "Architectural horizontal or vertical rule with optional centered index label.",
    descriptionVi: "Đường kẻ phân tách ngang/dọc kiến trúc có thể kèm nhãn chỉ mục.",
    jsx: `<Separator />\n<Separator strong />`,
    render: () => (
      <div className="flex flex-col gap-3">
        <Separator />
        <Separator strong />
      </div>
    ),
  },
  {
    slug: "toast",
    kind: "ui",
    category: "display",
    title: "ToastStack",
    descriptionEn: "Non-blocking architectural notification stack with useFormaToast hook.",
    descriptionVi: "Ngăn xếp thông báo nổi kèm hook useFormaToast tiện dụng.",
    jsx: `const { toasts, push, dismiss } = useFormaToast();\n<ToastStack items={toasts} onDismiss={dismiss} />`,
    render: () => <ToastDemo />,
  },

  // Navigation & Layout
  {
    slug: "tabs",
    kind: "ui",
    category: "navigation",
    title: "Tabs",
    descriptionEn: "Sharp architectural tab bar built on @base-ui/react/tabs.",
    descriptionVi: "Thanh chuyển tab sắc nét xây dựng trên @base-ui/react/tabs.",
    jsx: `<Tabs defaultValue="shadcn"><TabsList><TabsTrigger value="shadcn">SHADCN</TabsTrigger><TabsTrigger value="cli">CLI</TabsTrigger></TabsList><TabsContent value="shadcn">npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json</TabsContent></Tabs>`,
    render: () => (
      <Tabs defaultValue="shadcn">
        <TabsList>
          <TabsTrigger value="shadcn">SHADCN</TabsTrigger>
          <TabsTrigger value="cli">CLI</TabsTrigger>
          <TabsTrigger value="mcp">MCP</TabsTrigger>
        </TabsList>
        <TabsContent value="shadcn" className="forma-mono text-xs">
          npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
        </TabsContent>
        <TabsContent value="cli" className="forma-mono text-xs">
          node packages/cli/dist/index.js add button data-table
        </TabsContent>
        <TabsContent value="mcp" className="forma-mono text-xs">
          node packages/cli/dist/index.js mcp
        </TabsContent>
      </Tabs>
    ),
  },
  {
    slug: "accordion",
    kind: "ui",
    category: "navigation",
    title: "Accordion",
    descriptionEn: "Numbered Swiss disclosure list built on @base-ui/react/accordion.",
    descriptionVi: "Danh sách đóng/mở đánh số Thụy Sĩ trên @base-ui/react/accordion.",
    jsx: `<Accordion defaultValue={["a1"]}><AccordionItem value="a1"><AccordionTrigger index="01">Grid</AccordionTrigger><AccordionContent>12 columns</AccordionContent></AccordionItem></Accordion>`,
    render: () => (
      <Accordion defaultValue={["a1"]}>
        <AccordionItem value="a1">
          <AccordionTrigger index="01">12-Column Swiss Raster</AccordionTrigger>
          <AccordionContent>
            Calibrated on a 4px unit grid with DIN √2 poster proportions.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="a2">
          <AccordionTrigger index="02">Vietnamese Typography</AccordionTrigger>
          <AccordionContent>
            Space Grotesk + Be Vietnam Pro preserve stacked diacritics cleanly.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    slug: "collapsible",
    kind: "ui",
    category: "navigation",
    title: "Collapsible",
    descriptionEn: "Lightweight single-panel disclosure built on @base-ui/react/collapsible.",
    descriptionVi: "Khung đóng/mở gọn nhẹ xây dựng trên @base-ui/react/collapsible.",
    jsx: `<Collapsible><CollapsibleTrigger>DETAILS ▾</CollapsibleTrigger><CollapsibleContent>Spec content</CollapsibleContent></Collapsible>`,
    render: () => (
      <Collapsible>
        <CollapsibleTrigger>
          <span>SPECIFICATION METADATA</span>
          <span>▾</span>
        </CollapsibleTrigger>
        <CollapsibleContent className="forma-mono text-xs text-[var(--forma-muted)]">
          REACT 19 · TAILWIND V4 · BASE UI V1 · ZERO PIXEL ART
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    slug: "breadcrumbs",
    kind: "ui",
    category: "navigation",
    title: "Breadcrumbs",
    descriptionEn: "Monospace structural path trail with crisp slash delimiters.",
    descriptionVi: "Đường dẫn phân cấp monospace sắc nét.",
    jsx: `<Breadcrumbs items={[{ label: "FORMA" }, { label: "REGISTRY" }, { label: "V2.4" }]} />`,
    render: () => <BreadcrumbsDemo />,
  },
  {
    slug: "pagination",
    kind: "ui",
    category: "navigation",
    title: "Pagination",
    descriptionEn: "Tabular Swiss page switcher with direct page selection and step controls.",
    descriptionVi: "Thanh phân trang dạng bảng số chuẩn Thụy Sĩ.",
    jsx: `<Pagination page={page} totalPages={5} onPageChange={setPage} />`,
    render: () => <PaginationDemo />,
  },
  {
    slug: "scroll-area",
    kind: "ui",
    category: "navigation",
    title: "ScrollArea",
    descriptionEn: "Custom-styled crisp scrollbar viewport built on @base-ui/react/scroll-area.",
    descriptionVi: "Vùng cuộn tùy biến gọn sắc trên @base-ui/react/scroll-area.",
    jsx: `<ScrollArea className="h-24 forma-inset p-3">...</ScrollArea>`,
    render: () => (
      <ScrollArea className="h-24 forma-inset p-3">
        <div className="forma-mono text-xs flex flex-col gap-1 text-[var(--forma-muted)]">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i}>
              {String(i + 1).padStart(2, "0")} · FORMA_RASTER_LINE · VERIFIED
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    slug: "carousel",
    kind: "ui",
    category: "navigation",
    title: "Carousel",
    descriptionEn: "Exhibition slide deck with 01 / 04 numeric index header and arrow navigation.",
    descriptionVi: "Trình chiếu áp-phích đánh số chỉ mục 01 / 03 kèm phím mũi tên.",
    jsx: `<Carousel slides={[{ id: "1", label: "SWISS", content: <div>Slide 1</div> }]} />`,
    render: () => (
      <Carousel
        slides={[
          {
            id: "c1",
            label: "SWISS 1958",
            content: (
              <div className="forma-display text-xl font-bold">
                Josef Müller-Brockmann · 12-Column Mathematical Grid
              </div>
            ),
          },
          {
            id: "c2",
            label: "BAUHAUS 1925",
            content: (
              <div className="forma-display text-xl font-bold">
                Kandinsky Primary Triad · Yellow △ · Red □ · Blue ○
              </div>
            ),
          },
          {
            id: "c3",
            label: "SBB 1944",
            content: (
              <div className="forma-display text-xl font-bold">
                Hans Hilfiker Clock · 58.5s Sweep + 1.5s Impulse Hold
              </div>
            ),
          },
        ]}
      />
    ),
  },
  {
    slug: "resizable",
    kind: "ui",
    category: "navigation",
    title: "Resizable",
    descriptionEn: "Pointer-draggable and keyboard-adjustable split grid pane with live percentage readout.",
    descriptionVi: "Thanh chia cột lưới kéo co giãn thật bằng chuột hoặc phím mũi tên.",
    jsx: `<Resizable first={<div>Index</div>} second={<div>Inspector</div>} defaultRatio={42} />`,
    render: () => (
      <Resizable
        defaultRatio={44}
        first={
          <div className="forma-mono text-xs">
            <div className="font-bold text-[var(--forma-accent)]">PANE A</div>
            <p className="mt-1 text-[var(--forma-muted)]">Drag divider →</p>
          </div>
        }
        second={
          <div className="forma-mono text-xs">
            <div className="font-bold text-[var(--forma-fg)]">PANE B</div>
            <p className="mt-1 text-[var(--forma-muted)]">Real-time split telemetry</p>
          </div>
        }
      />
    ),
  },

  // Overlays & Menus
  {
    slug: "dialog",
    kind: "ui",
    category: "overlays",
    title: "Dialog",
    descriptionEn: "Accessible Swiss modal dialog built on @base-ui/react/dialog.",
    descriptionVi: "Hộp thoại modal chuẩn tiếp cận xây dựng trên @base-ui/react/dialog.",
    jsx: `<Dialog><DialogTrigger render={<Button />}>Open</DialogTrigger><DialogContent index="MODAL · 01" title="Swiss Dialog">Body</DialogContent></Dialog>`,
    render: () => <DialogDemo />,
  },
  {
    slug: "alert-dialog",
    kind: "ui",
    category: "overlays",
    title: "AlertDialog",
    descriptionEn: "High-contrast confirmation gate for destructive or irreversible actions.",
    descriptionVi: "Hộp thoại xác nhận hành động quan trọng có độ tương phản cao.",
    jsx: `<AlertDialog><AlertDialogTrigger render={<Button variant="danger" />}>Reset</AlertDialogTrigger><AlertDialogContent title="Reset tokens?" /></AlertDialog>`,
    render: () => <AlertDialogDemo />,
  },
  {
    slug: "sheet",
    kind: "ui",
    category: "overlays",
    title: "Sheet",
    descriptionEn: "Slide-over architectural side sheet for token inspectors and details.",
    descriptionVi: "Bảng trượt cạnh bên để xem chi tiết thông số hoặc bộ lọc.",
    jsx: `<Sheet><SheetTrigger render={<Button />}>Open Sheet</SheetTrigger><SheetContent title="Inspector">Body</SheetContent></Sheet>`,
    render: () => (
      <Sheet>
        <SheetTrigger render={<Button size="sm" variant="outline" />}>
          Open Sheet
        </SheetTrigger>
        <SheetContent title="Token Inspector" subtitle="FORMA SHEET">
          <p className="text-sm text-[var(--forma-muted)]">
            Slide-over sheet aligned to the active movement tokens.
          </p>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    slug: "drawer",
    kind: "ui",
    category: "overlays",
    title: "Drawer",
    descriptionEn: "Bottom, left, or right edge-anchored architectural drawer panel.",
    descriptionVi: "Khung trượt cạnh dưới/trái/phải sắc gọn chuẩn lưới.",
    jsx: `<Drawer><DrawerTrigger render={<Button />}>Open Drawer</DrawerTrigger><DrawerContent side="bottom" title="Bottom Deck">Body</DrawerContent></Drawer>`,
    render: () => (
      <Drawer>
        <DrawerTrigger render={<Button size="sm" variant="secondary" />}>
          Open Bottom Drawer
        </DrawerTrigger>
        <DrawerContent side="bottom" code="DRAWER · 01" title="Architectural Drawer">
          <p className="text-sm text-[var(--forma-muted)]">
            Edge-anchored drawer supporting bottom, left, and right sides.
          </p>
        </DrawerContent>
      </Drawer>
    ),
  },
  {
    slug: "popover",
    kind: "ui",
    category: "overlays",
    title: "Popover",
    descriptionEn: "Anchored floating surface built on @base-ui/react/popover.",
    descriptionVi: "Khung nổi neo theo nút kích hoạt trên @base-ui/react/popover.",
    jsx: `<Popover><PopoverTrigger render={<Button />}>Popover</PopoverTrigger><PopoverContent>Metrics</PopoverContent></Popover>`,
    render: () => (
      <Popover>
        <PopoverTrigger render={<Button size="sm" variant="outline" />}>
          Open Popover
        </PopoverTrigger>
        <PopoverContent>
          <div className="forma-mono text-xs font-bold text-[var(--forma-accent)] mb-1">
            TOKEN METRICS
          </div>
          <p className="text-xs text-[var(--forma-muted)]">
            Zero-blur floating popover anchored via Base UI positioner.
          </p>
        </PopoverContent>
      </Popover>
    ),
  },
  {
    slug: "hover-card",
    kind: "ui",
    category: "overlays",
    title: "HoverCard",
    descriptionEn: "Technical spec preview card triggered on hover/focus via @base-ui/react/preview-card.",
    descriptionVi: "Thẻ thông số xem trước khi di chuột hoặc focus trên @base-ui/react/preview-card.",
    jsx: `<HoverCard><HoverCardTrigger render={<Button variant="outline" />}>Hover Spec</HoverCardTrigger><HoverCardContent code="SPEC-01">Details</HoverCardContent></HoverCard>`,
    render: () => (
      <HoverCard>
        <HoverCardTrigger
          render={
            <button
              type="button"
              className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-3 py-1.5 text-xs font-bold"
            />
          }
        >
          HOVER FOR SPEC CARD →
        </HoverCardTrigger>
        <HoverCardContent code="DIN ISO 216">
          <div className="forma-display text-sm font-bold mb-1">
            Swiss Poster Aspect Ratio
          </div>
          <p className="text-xs text-[var(--forma-muted)]">
            1 : 1.414 (√2) preserves identical proportions when halved.
          </p>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    slug: "tooltip",
    kind: "ui",
    category: "overlays",
    title: "Tooltip",
    descriptionEn: "Instant high-contrast inverted tooltip built on @base-ui/react/tooltip.",
    descriptionVi: "Chú giải tức thì tương phản ngược sắc nét trên @base-ui/react/tooltip.",
    jsx: `<Tooltip content="Press ⌘K for Command Palette"><Button>Hover Me</Button></Tooltip>`,
    render: () => (
      <Tooltip content="12-column exposed Swiss grid [G]">
        <Button size="sm" variant="outline">
          Hover for Tooltip
        </Button>
      </Tooltip>
    ),
  },
  {
    slug: "dropdown-menu",
    kind: "ui",
    category: "overlays",
    title: "DropdownMenu",
    descriptionEn: "Keyboard-navigable action menu with shortcut rail built on @base-ui/react/menu.",
    descriptionVi: "Menu thả xuống điều hướng bàn phím kèm phím tắt.",
    jsx: `<DropdownMenu><DropdownMenuTrigger render={<Button />}>Menu ▾</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem shortcut="⌘E">Export SVG</DropdownMenuItem></DropdownMenuContent></DropdownMenu>`,
    render: () => <DropdownMenuDemo />,
  },
  {
    slug: "context-menu",
    kind: "ui",
    category: "overlays",
    title: "ContextMenu",
    descriptionEn: "Crisp bordered right-click architectural menu built on @base-ui/react/context-menu.",
    descriptionVi: "Menu chuột phải kẻ khung sắc gọn xây dựng trên @base-ui/react/context-menu.",
    jsx: `<ContextMenu><ContextMenuTrigger>Right-click area</ContextMenuTrigger><ContextMenuContent><ContextMenuItem shortcut="⌘C">Copy Token</ContextMenuItem></ContextMenuContent></ContextMenu>`,
    render: () => <ContextMenuDemo />,
  },

  // Wave 6 (v2.4.0) — 12 Micro-Components
  {
    slug: "segmented-control",
    kind: "ui",
    category: "navigation",
    title: "SegmentedControl",
    descriptionEn: "Grid-locked single-select segmented control with GPU transform sliding indicator, arrow-key navigation, and reduced-motion parity.",
    descriptionVi: "Thanh chọn chế độ đơn phân đoạn có indicator trượt GPU transform, phím mũi tên và tôn trọng reduced-motion.",
    jsx: `<SegmentedControl ariaLabel="View mode" defaultValue="grid" options={[{ value: "grid", label: "Grid", count: 12 }, { value: "list", label: "List", count: 6 }, { value: "split", label: "Split", count: 2 }]} />`,
    render: () => <SegmentedControlDemo />,
  },
  {
    slug: "number-stepper",
    kind: "ui",
    category: "inputs",
    title: "NumberStepper",
    descriptionEn: "Precision tabular-nums numeric stepper with min/max/step bounds, press-and-hold repeat, tactile 0.94 press scale, and keyboard spinbutton support.",
    descriptionVi: "Bộ tăng giảm số chính xác tabular-nums, hỗ trợ min/max/step, nhấn giữ liên tục và phím mũi tên spinbutton.",
    jsx: `<NumberStepper label="Columns" defaultValue={12} min={1} max={12} unit="col" />`,
    render: () => <NumberStepperDemo />,
  },
  {
    slug: "status-dot",
    kind: "ui",
    category: "display",
    title: "StatusDot",
    descriptionEn: "Razor-sharp geometric status indicator across 5 semantic tones with optional reduced-motion-safe pulse and movement-adaptive shape.",
    descriptionVi: "Chấm trạng thái hình học sắc nét 5 tone ngữ nghĩa, hỗ trợ pulse an toàn reduced-motion và đổi hình theo trường phái.",
    jsx: `<StatusDot tone="success" label="ONLINE" pulse />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-4">
        <StatusDot tone="neutral" label="IDLE" />
        <StatusDot tone="success" label="LIVE TELEMETRY" pulse />
        <StatusDot tone="warning" label="DEPLOYING" pulse />
        <StatusDot tone="danger" label="DEGRADED" />
        <StatusDot tone="info" label="SYNCING" />
      </div>
    ),
  },
  {
    slug: "callout",
    kind: "ui",
    category: "display",
    title: "IndexCallout",
    descriptionEn: "Swiss editorial indexed callout block (e.g. 01 / NOTE) with semantic tones, max 2-layer hairline framing, and optional action slot.",
    descriptionVi: "Khối chú thích biên tập đánh số kiểu Thụy Sĩ (01 / NOTE) tối đa 2 lớp viền kèm khe hành động.",
    jsx: `<IndexCallout index="01" tag="SPEC" tone="accent" title="Grid Precision">Use tabular-nums on live telemetry.</IndexCallout>`,
    render: () => (
      <div className="flex flex-col gap-3">
        <IndexCallout index="01" tag="SPEC" tone="accent" title="Swiss Border Discipline">
          Maximum 2 nested bordered layers for calm visual hierarchy across all 5 movements.
        </IndexCallout>
        <IndexCallout index="02" tag="A11Y" tone="success" title="WCAG 2.2 Ready" compact>
          Status tones always pair semantic color with legible monospace text.
        </IndexCallout>
        <IndexCallout index="03" tag="CAUTION" tone="warning" title="Mobile Input Scale" compact>
          Keep form inputs at 16px+ on narrow viewports to prevent iOS auto-zoom.
        </IndexCallout>
      </div>
    ),
  },
  {
    slug: "copy-field",
    kind: "ui",
    category: "inputs",
    title: "CopyField",
    descriptionEn: "Single-line architectural command/code copy field with width-stable Copied swap (70-110ms), polite live announcement, and click-to-select.",
    descriptionVi: "Trường sao chép lệnh/URL 1 dòng sắc nét, đổi chữ Copy/Copied không giật bề rộng và thông báo aria-live polite.",
    jsx: `<CopyField label="Install Command" value="npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/copy-field.json" />`,
    render: () => <CopyFieldDemo />,
  },
  {
    slug: "inline-edit",
    kind: "ui",
    category: "inputs",
    title: "InlineEdit",
    descriptionEn: "Zero-layout-shift inline headline and label editor with Enter save, Escape cancel, mobile 16px input safety, and polite status announcements.",
    descriptionVi: "Trình sửa tiêu đề/nhãn tại chỗ không nhảy bố cục, hỗ trợ Enter lưu, Esc hủy và validation ngay trên dòng.",
    jsx: `<InlineEdit as="h3" label="Project name" defaultValue="Zürich Grid v2.4" />`,
    render: () => <InlineEditDemo />,
  },
  {
    slug: "avatar-group",
    kind: "ui",
    category: "display",
    title: "AvatarGroup",
    descriptionEn: "Geometric overlapping avatar stack with concentric cutout borders, theme-aware shapes, and tabular +N overflow counter.",
    descriptionVi: "Nhóm avatar xếp chồng hình học có viền cắt lớp đồng tâm và bộ đếm +N chuẩn tabular-nums.",
    jsx: `<AvatarGroup max={4} items={[{ id: "1", name: "Minh Tran", fallback: "MT" }, { id: "2", name: "Josef Brockmann", fallback: "JB" }]} />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-6">
        <AvatarGroup
          max={4}
          items={[
            { id: "1", name: "Minh Tran", fallback: "MT", tone: "accent" },
            { id: "2", name: "Josef Brockmann", fallback: "JB", tone: "secondary" },
            { id: "3", name: "Anni Albers", fallback: "AA", tone: "tertiary" },
            { id: "4", name: "Max Bill", fallback: "MB" },
            { id: "5", name: "Karl Gerstner", fallback: "KG" },
            { id: "6", name: "Armin Hofmann", fallback: "AH" },
            { id: "7", name: "Emil Ruder", fallback: "ER" },
          ]}
        />
        <AvatarGroup
          max={3}
          size="sm"
          shape="circle"
          items={[
            { id: "a", name: "Zürich", fallback: "ZH", tone: "secondary" },
            { id: "b", name: "Basel", fallback: "BS", tone: "accent" },
            { id: "c", name: "Dessau", fallback: "DE", tone: "tertiary" },
            { id: "d", name: "Saigon", fallback: "SG" },
            { id: "e", name: "Tokyo", fallback: "TY" },
          ]}
        />
      </div>
    ),
  },
  {
    slug: "rating",
    kind: "ui",
    category: "inputs",
    title: "GeometricRating",
    descriptionEn: "Bauhaus/Swiss geometric 1-5 rating selector using pure squares, circles, triangles, or calibration bars with full radiogroup keyboard navigation.",
    descriptionVi: "Bộ đánh giá hình học 1–5 thuần Bauhaus/Swiss (vuông, tròn, tam giác, vạch thước) hỗ trợ điều hướng phím radiogroup.",
    jsx: `<GeometricRating ariaLabel="Grid precision" defaultValue={4} shape="square" />`,
    render: () => <GeometricRatingDemo />,
  },
  {
    slug: "sparkline",
    kind: "ui",
    category: "display",
    title: "SteppedSparkline",
    descriptionEn: "Zero-dependency stepped SVG sparkline with interactive pointer/keyboard scrubber, tabular-nums readout, and movement-aware stroke tokens.",
    descriptionVi: "Biểu đồ mini bậc thang SVG 0-dependency có thước gióng tương tác chuột/phím mũi tên và readout tabular-nums.",
    jsx: `<SteppedSparkline data={[18, 24, 21, 35, 29, 44, 38]} unit="ms" tone="accent" />`,
    render: () => (
      <div className="flex flex-col gap-3">
        <SteppedSparkline
          data={[
            { value: 18, label: "00:00" },
            { value: 24, label: "04:00" },
            { value: 19, label: "08:00" },
            { value: 36, label: "12:00" },
            { value: 28, label: "16:00" },
            { value: 42, label: "20:00" },
            { value: 31, label: "24:00" },
          ]}
          unit="ms"
          tone="accent"
        />
        <SteppedSparkline
          data={[120, 145, 160, 152, 188, 210, 198, 240]}
          unit="r/s"
          tone="success"
        />
        <SteppedSparkline
          data={[4.2, 3.8, 3.5, 4.1, 2.9, 2.7]}
          unit="s"
          tone="info"
        />
      </div>
    ),
  },
  {
    slug: "meter",
    kind: "ui",
    category: "display",
    title: "GridMeter",
    descriptionEn: "Segmented grid-calibrated meter with automatic low/mid/high semantic thresholds, native meter ARIA semantics, and tabular-nums telemetry.",
    descriptionVi: "Thước đo chia vạch lưới 12 ô với 3 ngưỡng màu/nhãn tự động low/mid/high và ngữ nghĩa ARIA meter chuẩn.",
    jsx: `<GridMeter label="CPU Load" value={42} showScale />`,
    render: () => <GridMeterDemo />,
  },
  {
    slug: "empty-state",
    kind: "ui",
    category: "display",
    title: "EmptyState",
    descriptionEn: "Minimalist grid-aligned empty state container with geometric mark, index code, concise copy, and action slot.",
    descriptionVi: "Khối trạng thái trống tối giản chuẩn lưới 12 cột có dấu ấn hình học, mã chỉ mục và khe nút hành động.",
    jsx: `<EmptyState index="00 / EMPTY" title="No results found" description="Try adjusting your filters." action={<Button size="sm">Reset</Button>} />`,
    render: () => <EmptyStateDemo />,
  },
  {
    slug: "split-pane",
    kind: "ui",
    category: "navigation",
    title: "SplitPane",
    descriptionEn: "Grid-snapping two-pane layout with pointer drag, keyboard arrow/Home/End control, double-click reset, and automatic single-column mobile collapse.",
    descriptionVi: "Bố cục chia 2 khung bắt lưới cột (snapColumns), hỗ trợ kéo/phím mũi tên, double-click reset và tự thu gọn 1 cột trên mobile.",
    span: "full",
    jsx: `<SplitPane snapColumns={12} defaultRatio={50} primary={<div>Left Pane</div>} secondary={<div>Right Pane</div>} />`,
    render: () => <SplitPaneDemo />,
  },
];

function SegmentedControlDemo() {
  const [view, setView] = React.useState<"grid" | "list" | "split">("grid");
  const [scale, setScale] = React.useState<"sm" | "md">("md");
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          ariaLabel="Layout view"
          value={view}
          onValueChange={setView}
          size={scale}
          options={[
            { value: "grid", label: "Grid", count: 12 },
            { value: "list", label: "List", count: 6 },
            { value: "split", label: "Split", count: 2 },
          ]}
        />
        <SegmentedControl
          ariaLabel="Control size"
          value={scale}
          onValueChange={setScale}
          size="sm"
          options={[
            { value: "sm", label: "SM" },
            { value: "md", label: "MD" },
          ]}
        />
      </div>
      <div className="forma-mono text-xs text-[var(--forma-muted)]">
        Active mode: <strong className="text-[var(--forma-fg)] uppercase">{view}</strong> ({scale})
      </div>
    </div>
  );
}

function NumberStepperDemo() {
  const [cols, setCols] = React.useState(12);
  const [ratio, setRatio] = React.useState(1.5);
  return (
    <div className="flex flex-wrap items-end gap-5">
      <NumberStepper
        label="Grid Columns"
        value={cols}
        onValueChange={setCols}
        min={1}
        max={12}
        unit="col"
      />
      <NumberStepper
        label="Type Scale"
        value={ratio}
        onValueChange={setRatio}
        min={0.5}
        max={4.0}
        step={0.5}
        precision={1}
        unit="×"
        allowDirectInput
      />
    </div>
  );
}

function CopyFieldDemo() {
  const [count, setCount] = React.useState(0);
  return (
    <div className="flex flex-col gap-3">
      <CopyField
        label="SHADCN ADD"
        value="npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/copy-field.json"
        onCopied={() => setCount((c) => c + 1)}
      />
      <div className="forma-mono forma-tabular text-[11px] text-[var(--forma-muted)]">
        Copies this session: <strong className="text-[var(--forma-fg)]">{count}</strong>
      </div>
    </div>
  );
}

function InlineEditDemo() {
  const [title, setTitle] = React.useState("Swiss Poster Exhibition 2026");
  const [code, setCode] = React.useState("REL-240");
  return (
    <div className="flex flex-col gap-2">
      <InlineEdit
        as="h3"
        label="Exhibition title"
        value={title}
        onSave={setTitle}
        validate={(v) => (v.length < 3 ? "At least 3 characters required" : null)}
        showActions
      />
      <InlineEdit
        as="span"
        label="Release code"
        value={code}
        onSave={setCode}
      />
      <div className="forma-mono text-[11px] text-[var(--forma-muted)]">
        Last saved: <strong className="text-[var(--forma-fg)]">{code}</strong> · {title}
      </div>
    </div>
  );
}

function GeometricRatingDemo() {
  const [sq, setSq] = React.useState(4);
  const [ci, setCi] = React.useState(3);
  const [tr, setTr] = React.useState(5);
  return (
    <div className="flex flex-col gap-3">
      <GeometricRating ariaLabel="Square rating" shape="square" value={sq} onValueChange={setSq} />
      <GeometricRating ariaLabel="Circle rating" shape="circle" value={ci} onValueChange={setCi} />
      <GeometricRating ariaLabel="Triangle rating" shape="triangle" value={tr} onValueChange={setTr} />
      <GeometricRating ariaLabel="Read only bar rating" shape="bar" value={4} readOnly />
    </div>
  );
}

function GridMeterDemo() {
  const [load, setLoad] = React.useState(76);
  return (
    <div className="flex flex-col gap-4">
      <GridMeter label="CPU Load" value={42} showScale />
      <GridMeter label="Memory (Live)" value={load} />
      <GridMeter label="Disk Usage" value={92} />
      <NumberStepper label="Adjust Memory" value={load} onValueChange={setLoad} min={0} max={100} step={8} unit="%" size="sm" />
    </div>
  );
}

function SplitPaneDemo() {
  const [ratio, setRatio] = React.useState(50);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {[
          { label: "4 / 8", r: 33.3 },
          { label: "6 / 6", r: 50 },
          { label: "8 / 4", r: 66.7 },
        ].map((preset) => (
          <Button
            key={preset.label}
            size="sm"
            variant="outline"
            onClick={() => setRatio(preset.r)}
          >
            {preset.label}
          </Button>
        ))}
      </div>
      <SplitPane
        ratio={ratio}
        onRatioChange={setRatio}
        snapColumns={12}
        primary={
          <div className="p-4 forma-mono text-xs flex flex-col gap-1">
            <strong className="text-[var(--forma-accent)]">INDEX PANE</strong>
            <span>01 · segmented-control</span>
            <span>02 · number-stepper</span>
            <span>03 · split-pane</span>
          </div>
        }
        secondary={
          <div className="p-4 text-xs text-[var(--forma-muted)] leading-relaxed">
            Drag the divider or focus it and press ArrowLeft / ArrowRight, Home, End, or Enter to snap along the 12-column Swiss grid. Auto-collapses cleanly below 640px.
          </div>
        }
      />
    </div>
  );
}
