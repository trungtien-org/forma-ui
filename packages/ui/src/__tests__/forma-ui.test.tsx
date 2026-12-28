import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  FormaProvider,
  useForma,
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  SplitFlapBoard,
  SwissRailwayClock,
  KineticHeadline,
  IndexTable,
  CommandPaletteTui,
  ThemeSpecimenBar,
  FORMA_ICON_NAMES,
  FORMA_THEMES,
} from "../index";

function ProviderHarness() {
  const { theme, mode, gridOverlay, setTheme, toggleMode, toggleGridOverlay } =
    useForma();
  return (
    <div>
      <span data-testid="state">
        {theme}:{mode}:{String(gridOverlay)}
      </span>
      <button onClick={() => setTheme("bauhaus")}>Set Bauhaus</button>
      <button onClick={toggleMode}>Toggle Mode</button>
      <button onClick={toggleGridOverlay}>Toggle Grid</button>
    </div>
  );
}

describe("Forma UI Core & Signature Components", () => {
  it("exposes all 5 graphic movements and 48 geometric SVG icons", () => {
    expect(FORMA_THEMES).toEqual([
      "swiss",
      "bauhaus",
      "brutal",
      "tui",
      "poster",
    ]);
    expect(FORMA_ICON_NAMES.length).toBe(48);
  });

  it("FormaProvider updates root attributes and supports scoped previews", () => {
    render(
      <FormaProvider defaultTheme="swiss" defaultMode="light">
        <ProviderHarness />
      </FormaProvider>,
    );

    expect(document.documentElement.getAttribute("data-forma-theme")).toBe("swiss");
    expect(document.documentElement.getAttribute("data-forma-mode")).toBe("light");

    fireEvent.click(screen.getByText("Set Bauhaus"));
    fireEvent.click(screen.getByText("Toggle Mode"));
    fireEvent.click(screen.getByText("Toggle Grid"));

    expect(screen.getByTestId("state")).toHaveTextContent("bauhaus:dark:true");
    expect(document.documentElement.getAttribute("data-forma-theme")).toBe("bauhaus");
    expect(document.documentElement.getAttribute("data-forma-mode")).toBe("dark");
    expect(document.documentElement.getAttribute("data-forma-grid")).toBe("true");
  });

  it("renders Button, Badge, and Card with Swiss index markers", () => {
    const onClick = vi.fn();
    render(
      <FormaProvider target="self">
        <Card index="01">
          <CardHeader>
            <CardTitle>Kiến trúc Lưới Thụy Sĩ</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="accent">LIVE</Badge>
            <Button shortcut="⌘K" onClick={onClick}>
              Execute
            </Button>
          </CardContent>
        </Card>
      </FormaProvider>,
    );

    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("Kiến trúc Lưới Thụy Sĩ")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Execute/i }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders SplitFlapBoard with mechanical cells and header", () => {
    render(
      <FormaProvider target="self" defaultReducedMotion>
        <SplitFlapBoard
          header="SBB DEPARTURES"
          columns={12}
          rows={2}
          lines={["■ IC3 CHUR", "● SE1 SAIGON"]}
        />
      </FormaProvider>,
    );

    expect(screen.getByText("SBB DEPARTURES")).toBeInTheDocument();
    expect(screen.getByText("SOLARI · 2×12")).toBeInTheDocument();
  });

  it("renders SwissRailwayClock with 58.5s sweep and 1.5s SBB pause state", () => {
    // 14:22:59.100 is inside the authentic 1.5-second SBB pause window (>= 58.5s)
    const holdTime = new Date(2026, 11, 28, 14, 22, 59, 100);
    render(
      <FormaProvider target="self">
        <SwissRailwayClock fixedDate={holdTime} station="ZÜRICH HB" />
      </FormaProvider>,
    );

    expect(screen.getByText("HOLD 1.5s · PULSE")).toBeInTheDocument();
    expect(screen.getByText("14:22:59")).toBeInTheDocument();
  });

  it("renders KineticHeadline preserving Vietnamese words cleanly", () => {
    render(
      <FormaProvider target="self">
        <KineticHeadline
          eyebrow="TIẾNG VIỆT"
          text="Thiết kế Hệ thống Chữ động"
          accentWordIndex={2}
        />
      </FormaProvider>,
    );

    expect(screen.getByText("TIẾNG VIỆT")).toBeInTheDocument();
    expect(screen.getByText("Hệ")).toBeInTheDocument();
    expect(screen.getByText("thống")).toBeInTheDocument();
  });

  it("filters and navigates IndexTable rows and triggers CommandPaletteTui", () => {
    const onExec = vi.fn();
    render(
      <FormaProvider target="self">
        <ThemeSpecimenBar />
        <IndexTable
          title="NODES"
          rows={[
            { id: "ZRH", latency: 8 },
            { id: "SGN", latency: 11 },
          ]}
          rowKey={(r) => String(r.id)}
          columns={[
            { key: "id", header: "ID" },
            { key: "latency", header: "MS", align: "right" },
          ]}
        />
        <CommandPaletteTui
          open
          onOpenChange={() => {}}
          commands={[
            {
              id: "cmd-1",
              label: "Switch to Swiss",
              group: "THEME",
              onSelect: onExec,
            },
          ]}
        />
      </FormaProvider>,
    );

    fireEvent.change(screen.getByLabelText("Filter table rows"), {
      target: { value: "SGN" },
    });
    expect(screen.getByText("SGN")).toBeInTheDocument();
    expect(screen.queryByText("ZRH")).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("Switch to Swiss"));
    expect(onExec).toHaveBeenCalledTimes(1);
  });
});
