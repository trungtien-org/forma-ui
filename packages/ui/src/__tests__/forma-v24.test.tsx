import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import {
  AvatarGroup,
  CodeBlock,
  CopyField,
  EmptyState,
  ExportPanel,
  FormaProvider,
  GeometricRating,
  GridMeter,
  IndexCallout,
  InlineEdit,
  LayoutRuler,
  NumberStepper,
  PromptLibrary,
  SecretField,
  SegmentedControl,
  SplitPane,
  StatusDot,
  SteppedSparkline,
  ThemeSpecimenBar,
  TypeScale,
} from "../index";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Forma UI v2.4 — 12 Micro-Components & Craft Upgrade", () => {
  it("SegmentedControl: supports click, roving tabIndex, arrow keys skipping disabled, Home/End", () => {
    const onValueChange = vi.fn();
    render(
      <FormaProvider target="self" theme="swiss" reducedMotion>
        <SegmentedControl
          ariaLabel="View mode"
          defaultValue="grid"
          onValueChange={onValueChange}
          options={[
            { value: "grid", label: "Grid", count: 12 },
            { value: "list", label: "List", disabled: true },
            { value: "split", label: "Split", count: 2 },
          ]}
        />
      </FormaProvider>,
    );

    const gridBtn = screen.getByRole("radio", { name: /grid/i });
    const splitBtn = screen.getByRole("radio", { name: /split/i });
    expect(gridBtn).toHaveAttribute("aria-checked", "true");
    expect(gridBtn).toHaveAttribute("tabindex", "0");
    expect(splitBtn).toHaveAttribute("tabindex", "-1");

    fireEvent.keyDown(gridBtn, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("split");
    expect(splitBtn).toHaveAttribute("aria-checked", "true");

    fireEvent.keyDown(splitBtn, { key: "Home" });
    expect(onValueChange).toHaveBeenCalledWith("grid");

    fireEvent.keyDown(gridBtn, { key: "End" });
    expect(onValueChange).toHaveBeenCalledWith("split");
  });

  it("NumberStepper: clamps bounds, avoids float drift, handles keyboard spinbutton", () => {
    const onValueChange = vi.fn();
    render(
      <FormaProvider target="self" theme="bauhaus">
        <NumberStepper
          label="Scale"
          defaultValue={0.1}
          step={0.2}
          min={0}
          max={0.5}
          precision={1}
          onValueChange={onValueChange}
        />
      </FormaProvider>,
    );

    const spin = screen.getByRole("spinbutton", { name: "Scale" });
    expect(spin).toHaveAttribute("aria-valuenow", "0.1");

    fireEvent.keyDown(spin, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith(0.3);
    expect(spin).toHaveAttribute("aria-valuenow", "0.3");

    fireEvent.keyDown(spin, { key: "End" });
    expect(onValueChange).toHaveBeenLastCalledWith(0.5);
    expect(screen.getByRole("button", { name: "Increase Scale" })).toBeDisabled();

    fireEvent.keyDown(spin, { key: "Home" });
    expect(onValueChange).toHaveBeenLastCalledWith(0);
    expect(screen.getByRole("button", { name: "Decrease Scale" })).toBeDisabled();
  });

  it("StatusDot: renders semantic label, status role when unlabeled, and disables pulse under reducedMotion", () => {
    const { rerender, container } = render(
      <FormaProvider target="self" theme="swiss" reducedMotion={false}>
        <StatusDot tone="success" label="ONLINE" pulse />
      </FormaProvider>,
    );
    expect(screen.getByText("ONLINE")).toBeInTheDocument();
    expect(container.querySelector('[data-forma-pulse="true"]')).not.toBeNull();

    rerender(
      <FormaProvider target="self" theme="tui" reducedMotion>
        <StatusDot tone="danger" aria-label="Service offline" pulse />
      </FormaProvider>,
    );
    expect(screen.getByRole("status", { name: "Service offline" })).toBeInTheDocument();
    expect(container.querySelector('[data-forma-pulse="true"]')).toBeNull();
  });

  it("IndexCallout: renders note landmark with index, tag, title, body, and action", () => {
    render(
      <FormaProvider target="self" theme="swiss">
        <IndexCallout
          index="01"
          tag="SPEC"
          title="Swiss Alignment Rule"
          tone="accent"
          action={<a href="#spec">Read</a>}
        >
          Keep borders strictly under 2 nested layers.
        </IndexCallout>
      </FormaProvider>,
    );
    expect(screen.getByRole("note")).toBeInTheDocument();
    expect(screen.getByText("01 / SPEC")).toBeInTheDocument();
    expect(screen.getByText("Swiss Alignment Rule")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read" })).toBeInTheDocument();
  });

  it("CopyField: copies value to clipboard, swaps width-stable label, resets after timeout", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    const onCopied = vi.fn();

    render(
      <FormaProvider target="self" theme="swiss">
        <CopyField
          value="npx shadcn@latest add button"
          label="Install"
          copyLabel="COPY"
          copiedLabel="COPIED ✓"
          copiedDurationMs={1200}
          onCopied={onCopied}
        />
      </FormaProvider>,
    );

    const btn = screen.getByRole("button", { name: /copy install/i });
    expect(btn.querySelector(".forma-text-swap")?.children).toHaveLength(2);

    await act(async () => {
      fireEvent.click(btn);
    });
    expect(writeText).toHaveBeenCalledWith("npx shadcn@latest add button");
    expect(onCopied).toHaveBeenCalledWith("npx shadcn@latest add button");
    expect(screen.getByRole("status")).toHaveTextContent(/copied/i);

    act(() => {
      vi.advanceTimersByTime(1300);
    });
    expect(screen.getByRole("status")).toHaveTextContent("");
  });

  it("InlineEdit: enters edit mode, validates, commits on Enter, cancels on Escape", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    render(
      <FormaProvider target="self" theme="swiss">
        <InlineEdit
          label="Project title"
          defaultValue="Alpha Grid"
          validate={(val) => (val.length < 3 ? "Minimum 3 chars" : null)}
          onSave={onSave}
          onCancel={onCancel}
        />
      </FormaProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /edit project title/i }));
    const input = screen.getByRole("textbox", { name: "Project title" });
    fireEvent.change(input, { target: { value: "A" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByRole("alert")).toHaveTextContent("Minimum 3 chars");
    expect(onSave).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: "Forma Studio" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("Forma Studio");
    expect(screen.getByText("Forma Studio")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /edit project title/i }));
    const input2 = screen.getByRole("textbox", { name: "Project title" });
    fireEvent.change(input2, { target: { value: "Discarded" } });
    fireEvent.keyDown(input2, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Forma Studio")).toBeInTheDocument();
  });

  it("AvatarGroup: truncates to max and displays +N overflow counter only when needed", () => {
    const items = [
      { id: "1", name: "Minh Tran", fallback: "MT" },
      { id: "2", name: "Josef Brockmann", fallback: "JB" },
      { id: "3", name: "Anni Albers", fallback: "AA" },
      { id: "4", name: "Max Bill", fallback: "MB" },
      { id: "5", name: "Karl Gerstner", fallback: "KG" },
    ];
    const { rerender } = render(
      <FormaProvider target="self" theme="bauhaus">
        <AvatarGroup items={items} max={3} />
      </FormaProvider>,
    );
    expect(screen.getByRole("group", { name: "5 members" })).toBeInTheDocument();
    expect(screen.getByLabelText("2 more members")).toHaveTextContent("+2");

    rerender(
      <FormaProvider target="self" theme="swiss">
        <AvatarGroup items={items.slice(0, 3)} max={3} />
      </FormaProvider>,
    );
    expect(screen.queryByLabelText(/more members/i)).toBeNull();
  });

  it("GeometricRating: supports click, keyboard navigation, and readOnly mode", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <FormaProvider target="self" theme="poster">
        <GeometricRating
          ariaLabel="Grid precision"
          defaultValue={3}
          shape="triangle"
          onValueChange={onValueChange}
        />
      </FormaProvider>,
    );

    const third = screen.getByRole("radio", { name: "3 of 5" });
    expect(third).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(third, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenLastCalledWith(4);

    fireEvent.keyDown(screen.getByRole("radio", { name: "4 of 5" }), {
      key: "Home",
    });
    expect(onValueChange).toHaveBeenLastCalledWith(1);

    rerender(
      <FormaProvider target="self" theme="swiss">
        <GeometricRating value={4} readOnly />
      </FormaProvider>,
    );
    expect(screen.getByRole("img", { name: "4 out of 5" })).toBeInTheDocument();
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
  });

  it("SteppedSparkline: handles empty, single, flat, and interactive series with arrow scrub", () => {
    const { rerender } = render(
      <FormaProvider target="self" theme="swiss">
        <SteppedSparkline data={[]} />
      </FormaProvider>,
    );
    expect(screen.getByRole("img", { name: "Empty sparkline" })).toBeInTheDocument();

    rerender(
      <FormaProvider target="self" theme="tui">
        <SteppedSparkline data={[50, 50, 50]} unit="ms" />
      </FormaProvider>,
    );
    expect(screen.getByRole("img", { name: /min 50ms, max 50ms/i })).toBeInTheDocument();

    rerender(
      <FormaProvider target="self" theme="swiss">
        <SteppedSparkline
          data={[
            { value: 10, label: "P1" },
            { value: 25, label: "P2" },
            { value: 18, label: "P3" },
          ]}
          unit="ms"
        />
      </FormaProvider>,
    );
    const chart = screen.getByRole("img", { name: /min 10ms, max 25ms, latest 18ms/i });
    fireEvent.keyDown(chart, { key: "Home" });
    expect(screen.getByText("10ms")).toBeInTheDocument();
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    expect(screen.getByText("25ms")).toBeInTheDocument();
  });

  it("GridMeter: exposes meter ARIA attributes and semantic threshold labels (normal & inverted)", () => {
    const { rerender } = render(
      <FormaProvider target="self" theme="swiss">
        <GridMeter label="CPU Load" value={92} showScale />
      </FormaProvider>,
    );
    const meter = screen.getByRole("meter", { name: "CPU Load" });
    expect(meter).toHaveAttribute("aria-valuenow", "92");
    expect(screen.getByText("HIGH")).toBeInTheDocument();

    rerender(
      <FormaProvider target="self" theme="brutal">
        <GridMeter label="Battery" value={15} invertThresholds thresholds={{ low: 20, high: 50 }} />
      </FormaProvider>,
    );
    expect(screen.getByRole("meter", { name: "Battery" })).toHaveAttribute(
      "aria-valuetext",
      "15% (LOW)",
    );
    expect(screen.getByText("LOW")).toBeInTheDocument();
  });

  it("EmptyState: renders status landmark, geometric mark, copy, and actions", () => {
    render(
      <FormaProvider target="self" theme="swiss">
        <EmptyState
          index="00 / EMPTY"
          title="No matches found"
          description="Try resetting your active filters."
          action={<button type="button">Reset</button>}
        />
      </FormaProvider>,
    );
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("No matches found")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("SplitPane: snaps to 12 columns, supports keyboard resize/Home/End/Enter, and vertical orientation", () => {
    const onRatioChange = vi.fn();
    const { rerender } = render(
      <FormaProvider target="self" theme="swiss">
        <SplitPane
          primary={<div>Left</div>}
          secondary={<div>Right</div>}
          snapColumns={12}
          defaultRatio={50}
          collapseBelow={0}
          onRatioChange={onRatioChange}
        />
      </FormaProvider>,
    );

    const sep = screen.getByRole("separator", { name: "Resize panes" });
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
    expect(screen.getByText("6 / 6 COL")).toBeInTheDocument();

    fireEvent.keyDown(sep, { key: "ArrowRight" });
    expect(onRatioChange).toHaveBeenLastCalledWith(58.3);

    fireEvent.keyDown(sep, { key: "Home" });
    expect(onRatioChange).toHaveBeenLastCalledWith(20);

    fireEvent.keyDown(sep, { key: "Enter" });
    expect(onRatioChange).toHaveBeenLastCalledWith(50);

    rerender(
      <FormaProvider target="self" theme="poster">
        <SplitPane
          orientation="vertical"
          primary={<div>Top</div>}
          secondary={<div>Bottom</div>}
          collapseBelow={0}
        />
      </FormaProvider>,
    );
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "horizontal",
    );
  });

  it("ThemeSpecimenBar defaults to standalone frame and drops frame when embedded", () => {
    const { container, rerender } = render(
      <FormaProvider target="self" theme="swiss">
        <ThemeSpecimenBar />
      </FormaProvider>,
    );
    expect(container.querySelector(".forma-specimen-bar")).toHaveClass("forma-frame");

    rerender(
      <FormaProvider target="self" theme="swiss">
        <ThemeSpecimenBar variant="embedded" />
      </FormaProvider>,
    );
    expect(container.querySelector(".forma-specimen-bar")).not.toHaveClass("forma-frame");
  });

  it("FormaProvider sets documentElement colorScheme on root target", () => {
    render(
      <FormaProvider target="root" theme="tui" mode="dark">
        <div>Root</div>
      </FormaProvider>,
    );
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });

  it("TypeScale updates specimen text and ratio interactively", () => {
    render(
      <FormaProvider target="self" theme="swiss">
        <TypeScale locale="vi" />
      </FormaProvider>,
    );
    const input = screen.getByRole("textbox", { name: "Văn bản thử thang chữ" });
    fireEvent.change(input, { target: { value: "Thử nghiệm dấu Ế Ộ Ữ Ẫ" } });
    expect(screen.getAllByText("Thử nghiệm dấu Ế Ộ Ữ Ẫ").length).toBeGreaterThanOrEqual(5);
    fireEvent.click(screen.getByRole("radio", { name: "Bậc 3 (1.250)" }));
    expect(screen.getByText(/Tỷ lệ 1\.250/)).toBeInTheDocument();
  });

  it("LayoutRuler updates asymmetric column splits and column count", () => {
    render(
      <FormaProvider target="self" theme="swiss">
        <LayoutRuler locale="en" defaultColumns={12} defaultSplit={8} />
      </FormaProvider>,
    );
    expect(screen.getByText("8/12 · 67%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "8 col" }));
    expect(screen.getByText(/8 cols/)).toBeInTheDocument();
  });

  it("CopyField reports honest error alert instead of fake copied state when clipboard rejects or is unavailable, and stale timer does not mask error", async () => {
    vi.useFakeTimers();
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    const onCopied = vi.fn();
    render(
      <FormaProvider target="self" theme="swiss">
        <CopyField
          value="npx shadcn@latest add test"
          label="FailTest"
          copiedDurationMs={1000}
          onCopied={onCopied}
        />
      </FormaProvider>,
    );

    // 1st click resolves
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /copy failtest/i }));
    });
    expect(onCopied).toHaveBeenCalledTimes(1);

    // 2nd click rejects before 1st timer expires -> must cancel old timer and keep error alert visible
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(onCopied).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alert")).toHaveTextContent(/clipboard unavailable/i);

    // Advancing past old timer must NOT clear the error alert
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/clipboard unavailable/i);

    // Unavailable clipboard (undefined) also fails honestly
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/clipboard unavailable/i);
  });

  it("CodeBlock, SecretField, ExportPanel & PromptLibrary handle clipboard resolve, reject, and unavailable honestly", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const { unmount } = render(
      <FormaProvider target="self" theme="swiss">
        <CodeBlock code="const x = 1;" filename="sample.ts" />
        <SecretField label="DEMO TOKEN" defaultValue="demo_sample_1234" />
        <ExportPanel artifactName="demo" />
        <PromptLibrary />
      </FormaProvider>,
    );

    // Resolve path: verify exact clipboard payloads
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: /^copy$/i })[0]);
    });
    expect(writeText).toHaveBeenLastCalledWith("const x = 1;");

    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: /^copy$/i })[0]);
    });
    expect(writeText).toHaveBeenLastCalledWith("demo_sample_1234");

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /copy snippet/i }));
    });
    expect(writeText.mock.calls.at(-1)?.[0]).toContain('--forma-unit: 4px;');

    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: /copy prompt/i })[0]);
    });
    expect(writeText.mock.calls.at(-1)?.[0]).toContain("FormaProvider");

    // Reject path: every component shows real alert and NEVER shows COPIED
    writeText.mockRejectedValue(new Error("permission denied"));
    unmount();

    render(
      <FormaProvider target="self" theme="swiss">
        <CodeBlock code="const y = 2;" filename="fail.ts" />
        <SecretField label="DEMO TOKEN 2" defaultValue="demo_sample_5678" />
        <ExportPanel artifactName="fail" />
        <PromptLibrary />
      </FormaProvider>,
    );

    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: /^copy$/i })[0]);
      fireEvent.click(screen.getAllByRole("button", { name: /^copy$/i })[1]);
      fireEvent.click(screen.getByRole("button", { name: /copy snippet/i }));
      fireEvent.click(screen.getAllByRole("button", { name: /copy prompt/i })[0]);
    });

    const alerts = screen.getAllByRole("alert");
    expect(alerts.length).toBeGreaterThanOrEqual(4);
    for (const el of screen.queryAllByText("COPIED ✓")) {
      expect(el).toHaveAttribute("aria-hidden", "true");
    }
    expect(screen.getAllByRole("button", { name: /retry/i }).length).toBeGreaterThanOrEqual(4);
  });
});
