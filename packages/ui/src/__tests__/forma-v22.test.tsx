import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import {
  BauhausBadgeMatrix,
  Button,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Countdown,
  FileDropzone,
  FORMA_THEMES,
  FormaProvider,
  InteractiveTerminal,
  Kinetic404,
  KineticHeadline,
  SplitFlapBoard,
  SwissGridSystem,
  SwissRailwayClock,
  TemplateTuiPortfolio,
  TuiPane,
  useForma,
  type FormaMode,
} from "../index";

function ReducedMotionProbe() {
  const { reducedMotion, setReducedMotion } = useForma();
  return (
    <div>
      <span data-testid="rm-val">{String(reducedMotion)}</span>
      <button type="button" onClick={() => setReducedMotion(false)}>
        Override Off
      </button>
    </div>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Forma UI v2.2 — Accessibility, Reduced Motion, TUI Portfolio & 5x2 Matrix", () => {
  it("auto-detects OS prefers-reduced-motion and listens for dynamic media changes", () => {
    let listener: ((e: MediaQueryListEvent) => void) | null = null;
    const mockMatchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener: (_ev: string, fn: (e: MediaQueryListEvent) => void) => {
        listener = fn;
      },
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
      onchange: null,
    }));
    vi.stubGlobal("matchMedia", mockMatchMedia);

    render(
      <FormaProvider>
        <ReducedMotionProbe />
      </FormaProvider>,
    );

    expect(screen.getByTestId("rm-val")).toHaveTextContent("true");
    expect(document.documentElement.getAttribute("data-forma-reduced-motion")).toBe("true");

    act(() => {
      listener?.({ matches: false } as MediaQueryListEvent);
    });
    expect(screen.getByTestId("rm-val")).toHaveTextContent("false");
    expect(document.documentElement.getAttribute("data-forma-reduced-motion")).toBe("false");
  });

  it("renders TemplateTuiPortfolio and executes interactive shell commands & tabs", () => {
    render(
      <FormaProvider target="self" theme="tui" mode="dark">
        <TemplateTuiPortfolio locale="en" />
      </FormaProvider>,
    );

    expect(screen.getByText(/MINH TRAN/i)).toBeInTheDocument();
    expect(screen.getAllByText(/PRJ-01/i).length).toBeGreaterThanOrEqual(2);

    // Switch tab to STACK
    fireEvent.click(screen.getByRole("tab", { name: /STACK/i }));
    expect(screen.getByText(/TECHNICAL STACK MATRIX/i)).toBeInTheDocument();

    // Execute terminal command 'open 02'
    const cmdInput = screen.getByLabelText("Portfolio terminal command");
    fireEvent.change(cmdInput, { target: { value: "open 02" } });
    fireEvent.submit(cmdInput.closest("form")!);

    expect(screen.getByText(/INSPECTOR · PRJ-02/i)).toBeInTheDocument();
    expect(screen.getAllByText(/P99 11MS/i).length).toBeGreaterThanOrEqual(2);
  });

  it("renders Kinetic404 and invokes onGoHome callback", () => {
    const onGoHome = vi.fn();
    render(
      <FormaProvider target="self" defaultReducedMotion>
        <Kinetic404 onGoHome={onGoHome} />
      </FormaProvider>,
    );

    expect(screen.getByText("404")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /FLIP DIAGNOSTIC/i }));
    fireEvent.click(screen.getByRole("button", { name: /RETURN TO INDEX/i }));
    expect(onGoHome).toHaveBeenCalledTimes(1);
  });

  it("renders FileDropzone with native accessible button and removable file items", () => {
    render(
      <FormaProvider target="self">
        <FileDropzone />
      </FormaProvider>,
    );

    expect(screen.getByRole("button", { name: /DROP FILES ON GRID/i })).toBeInTheDocument();
    expect(screen.getByText("swiss-grid-spec.svg")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Remove swiss-grid-spec.svg"));
    expect(screen.queryByText("swiss-grid-spec.svg")).not.toBeInTheDocument();
  });

  it("smoke-renders core primitives & signature blocks cleanly across all 5 themes × Light/Dark", () => {
    const modes: FormaMode[] = ["light", "dark"];
    for (const theme of FORMA_THEMES) {
      for (const mode of modes) {
        const { unmount } = render(
          <FormaProvider target="self" theme={theme} mode={mode} defaultReducedMotion>
            <Card index={theme.toUpperCase()}>
              <CardHeader>
                <CardTitle>{`${theme}-${mode}`}</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="accent">LIVE</Badge>
                <Button variant="primary">Action</Button>
                <Countdown initialSeconds={120} compact />
                <BauhausBadgeMatrix />
                <SplitFlapBoard columns={10} rows={1} lines={["FORMA V2.2"]} />
                <SwissRailwayClock fixedDate={new Date(2026, 11, 29, 12, 0, 10)} size={120} />
                <TuiPane title="PANE">OK</TuiPane>
                <InteractiveTerminal />
              </CardContent>
            </Card>
          </FormaProvider>,
        );

        expect(screen.getByText(`${theme}-${mode}`)).toBeInTheDocument();
        unmount();
      }
    }
  });

  it("renders v2.3 SplitFlapBoard departure variant with rowAccents & sound toggle, KineticHeadline mechanical/indexTag, and SwissGridSystem caliper", () => {
    render(
      <FormaProvider target="self" theme="swiss" mode="light" defaultReducedMotion>
        <SplitFlapBoard
          columns={12}
          rows={2}
          variant="departure"
          rowAccents={["default", "accent"]}
          showSoundToggle
          header="ZURICH HB"
          lines={["■ IC3 14:07", "◆ ON TIME  "]}
        />
        <KineticHeadline
          text="Swiss Precision"
          effect="mechanical"
          indexTag="01 / SWISS"
          accentWordIndex={1}
        />
        <SwissGridSystem showCaliper sheetCode="SHEET 01 / 05">
          <span>Grid Content</span>
        </SwissGridSystem>
      </FormaProvider>,
    );

    const soundBtn = screen.getByRole("button", { name: /mechanical sound/i });
    expect(soundBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(soundBtn);
    expect(soundBtn).toHaveAttribute("aria-pressed", "true");

    expect(screen.getByText("01 / SWISS")).toBeInTheDocument();
    expect(screen.getByText("SHEET 01 / 05")).toBeInTheDocument();
    expect(screen.getByText("Grid Content")).toBeInTheDocument();
  });
});
