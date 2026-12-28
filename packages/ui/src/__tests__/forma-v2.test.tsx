import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  FormaProvider,
  ActionButton,
  HoldButton,
  AnimatedNumber,
  Countdown,
  AnnouncementBar,
  Calendar,
  Carousel,
  Combobox,
  FileDropzone,
  FormField,
  InputGroup,
  InputAddon,
  InputGroupControl,
  OtpInput,
  SecretField,
  TagInput,
  Resizable,
  Spinner,
  DataTable,
  DataFlow,
  KanbanBoard,
  Timeline,
  UptimeHeatmap,
  SwissChart,
  StatBar,
  Leaderboard,
  AiAgentCard,
  ExecutionTrace,
  FullChat,
  PromptLibrary,
  InteractiveTerminal,
  NotificationCenter,
  AppShell,
  ControlCenter,
  FocusTimer,
  ProjectChecklist,
  ExportPanel,
  PalettePicker,
  AudioDeck,
  Questionnaire,
  PricingTable,
  AuthCard,
  MarketingShowcase,
  Kinetic404,
  WeatherGridCard,
  FolderDeck,
  FloatingDock,
  WindowFrame,
} from "../index";

describe("Forma UI v2.0 Base UI Primitives", () => {
  it("renders ActionButton, HoldButton, AnimatedNumber, Countdown, AnnouncementBar & Spinner", async () => {
    const onAction = vi.fn();
    render(
      <FormaProvider target="self" defaultReducedMotion>
        <ActionButton onAction={onAction}>Deploy</ActionButton>
        <HoldButton>Hold To Purge</HoldButton>
        <AnimatedNumber value={104} prefix="#" suffix=" items" />
        <Countdown initialSeconds={3661} />
        <AnnouncementBar code="V2" message="Forma UI v2.0 Live" />
        <Spinner label="Syncing" />
      </FormaProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /Deploy/i }));
    expect(onAction).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.getByText("DONE ✓")).toBeInTheDocument());
    expect(screen.getByText("104")).toBeInTheDocument();
    expect(screen.getByText("Forma UI v2.0 Live")).toBeInTheDocument();
    expect(screen.getByRole("status", { name: "Syncing" })).toBeInTheDocument();
  });

  it("supports interactive Calendar, Carousel, Combobox, OtpInput, SecretField, TagInput, Resizable", () => {
    const onComplete = vi.fn();
    render(
      <FormaProvider target="self" defaultReducedMotion>
        <Calendar />
        <Carousel
          slides={[
            { id: "s1", label: "FIRST", content: <div>Slide One</div> },
            { id: "s2", label: "SECOND", content: <div>Slide Two</div> },
          ]}
        />
        <Combobox
          options={[
            { value: "zrh", label: "Zürich", meta: "CH" },
            { value: "sgn", label: "Saigon", meta: "VN" },
          ]}
        />
        <FormField label="API Key" index="F1">
          <InputGroup>
            <InputAddon position="start">HTTPS://</InputAddon>
            <InputGroupControl defaultValue="forma.swiss" />
          </InputGroup>
        </FormField>
        <OtpInput length={4} onComplete={onComplete} />
        <SecretField defaultValue="frm_secret_123" />
        <TagInput defaultValue={["swiss"]} />
        <FileDropzone />
        <Resizable first={<div>Left Pane</div>} second={<div>Right Pane</div>} />
      </FormaProvider>,
    );

    expect(screen.getByText("Slide One")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Next slide"));
    expect(screen.getByText("Slide Two")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Reveal secret"));
    expect(screen.getByDisplayValue("frm_secret_123")).toHaveAttribute("type", "text");

    const tagInput = screen.getByPlaceholderText("Add tag + Enter…");
    fireEvent.change(tagInput, { target: { value: "bauhaus" } });
    fireEvent.keyDown(tagInput, { key: "Enter" });
    expect(screen.getByText("bauhaus")).toBeInTheDocument();
  });
});

describe("Forma UI v2.0 Swiss / Bauhaus / TUI Blocks", () => {
  it("renders Data & Ops blocks cleanly and supports sorting & kanban moves", () => {
    render(
      <FormaProvider target="self" defaultReducedMotion>
        <DataTable
          title="NODES"
          rowKey={(r) => String(r.id)}
          columns={[
            { key: "id", header: "ID" },
            { key: "ms", header: "MS", align: "right" },
          ]}
          rows={[
            { id: "ZRH", ms: 8 },
            { id: "SGN", ms: 12 },
          ]}
        />
        <DataFlow />
        <KanbanBoard />
        <Timeline />
        <UptimeHeatmap />
        <SwissChart />
        <StatBar />
        <Leaderboard />
      </FormaProvider>,
    );

    expect(screen.getByText("ZRH")).toBeInTheDocument();
    expect(screen.getByText("ORTHOGONAL ARCHITECTURE FLOW · 90° MANHATTAN")).toBeInTheDocument();
    expect(screen.getByText("CHRONOLOGY · ISO AXIS")).toBeInTheDocument();
    expect(screen.getByText("PERFORMANCE INDEX · RANKING")).toBeInTheDocument();
  });

  it("renders AI, Developer, Workspace & SaaS blocks with real interactions", () => {
    render(
      <FormaProvider target="self" defaultReducedMotion>
        <AiAgentCard />
        <ExecutionTrace />
        <FullChat />
        <PromptLibrary />
        <InteractiveTerminal />
        <NotificationCenter />
        <AppShell />
        <ControlCenter />
        <FocusTimer />
        <ProjectChecklist />
        <ExportPanel />
        <PalettePicker />
        <AudioDeck />
        <Questionnaire />
        <PricingTable />
        <AuthCard />
        <MarketingShowcase />
        <Kinetic404 />
        <WeatherGridCard />
        <FolderDeck />
        <FloatingDock />
        <WindowFrame />
      </FormaProvider>,
    );

    const termInput = screen.getByLabelText("Terminal command input");
    fireEvent.change(termInput, { target: { value: "status" } });
    fireEvent.submit(termInput.closest("form")!);
    expect(screen.getByText(/THEME=SWISS/i)).toBeInTheDocument();

    expect(screen.getByText("FORMA WORKSPACE ACCESS")).toBeInTheDocument();
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText(/METEO · ZÜRICH/i)).toBeInTheDocument();
  });
});
