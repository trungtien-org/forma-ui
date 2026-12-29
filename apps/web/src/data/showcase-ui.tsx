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
  FileDropzone,
  FormaProvider,
  FormField,
  ColumnsIcon,
  HoldButton,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  IconButton,
  Input,
  InputAddon,
  InputGroup,
  InputGroupControl,
  Kbd,
  Label,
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
  Select,
  Separator,
  Sheet,
  SheetContent,
  SheetTrigger,
  Skeleton,
  Slider,
  Spinner,
  SplitFlapIcon,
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
  const [val, setVal] = React.useState(104);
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
        <Button size="sm" variant="primary" onClick={() => setVal(104)}>
          104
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
            description: "104/104 items live in showcase",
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
    render: () => (
      <div className="grid grid-cols-2 gap-2">
        <FormaProvider target="self" theme="bauhaus" mode="light">
          <div className="forma-frame p-3 flex flex-col gap-2">
            <Badge variant="accent">SCOPED BAUHAUS</Badge>
            <Button size="sm">Execute</Button>
          </div>
        </FormaProvider>
        <FormaProvider target="self" theme="tui" mode="dark">
          <div className="forma-frame p-3 flex flex-col gap-2">
            <Badge variant="accent">SCOPED TUI DARK</Badge>
            <Button size="sm">Execute</Button>
          </div>
        </FormaProvider>
      </div>
    ),
  },
  {
    slug: "forma-icons",
    kind: "ui",
    category: "foundation",
    title: "Forma Geometric Icons (48)",
    descriptionEn: "48 mathematical 24×24 Swiss vector icons with crisp 1.75px square-cap strokes.",
    descriptionVi: "48 biểu tượng vector 24×24 chuẩn hình học Thụy Sĩ nét vuông 1.75px.",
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
    render: () => (
      <div className="flex flex-wrap gap-2">
        <Button variant="primary" shortcut="↵">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    ),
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
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <HoldButton durationMs={900}>HOLD 0.9s TO PURGE</HoldButton>
        <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
          PRESS &amp; HOLD OR SPACE
        </span>
      </div>
    ),
  },
  {
    slug: "icon-button",
    kind: "ui",
    category: "actions",
    title: "IconButton",
    descriptionEn: "Square architectural icon-only control with required accessible label.",
    descriptionVi: "Nút biểu tượng vuông chuẩn tiếp cận cho thanh công cụ kỹ thuật.",
    jsx: `<IconButton label="Grid"><ColumnsIcon size={16} /></IconButton>`,
    render: () => (
      <div className="flex items-center gap-2">
        <IconButton label="Grid overlay" variant="primary">
          <ColumnsIcon size={16} />
        </IconButton>
        <IconButton label="Terminal" variant="outline">
          <TerminalIcon size={16} />
        </IconButton>
        <IconButton label="Swiss cross" variant="secondary">
          <SwissCrossIcon size={16} />
        </IconButton>
      </div>
    ),
  },
  {
    slug: "toggle-group",
    kind: "ui",
    category: "actions",
    title: "ToggleGroup",
    descriptionEn: "Segmented mathematical toggle bar built on @base-ui/react/toggle-group.",
    descriptionVi: "Thanh nút chọn phân đoạn xây dựng trên @base-ui/react/toggle-group.",
    jsx: `<ToggleGroup defaultValue={["grid"]}>\n  <ToggleGroupItem value="grid">GRID</ToggleGroupItem>\n  <ToggleGroupItem value="list">LIST</ToggleGroupItem>\n</ToggleGroup>`,
    render: () => (
      <ToggleGroup defaultValue={["grid"]}>
        <ToggleGroupItem value="grid">GRID</ToggleGroupItem>
        <ToggleGroupItem value="list">LIST</ToggleGroupItem>
        <ToggleGroupItem value="tui">TUI</ToggleGroupItem>
      </ToggleGroup>
    ),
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
    render: () => (
      <FormField
        index="01"
        label="Registry Namespace"
        required
        hint="Used for shadcn CLI installation path"
      >
        <Input defaultValue="@forma-ui/core" aria-label="Registry namespace" />
      </FormField>
    ),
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
    render: () => (
      <RadioGroup defaultValue="din">
        <RadioItem value="din" label="DIN ISO 216 (1 : 1.414)" description="Swiss poster ratio" />
        <RadioItem value="phi" label="Golden Section (1 : 1.618)" description="Harmonic balance" />
      </RadioGroup>
    ),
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
        All 104 items run cleanly across Light &amp; Dark movements.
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
    jsx: `<AnnouncementBar code="V2.0" message="Forma UI v2.0 — 104 items live!" ctaLabel="Explore" />`,
    render: () => (
      <AnnouncementBar
        code="V2.0"
        message="Forma UI v2.0 ships 104 Swiss/Bauhaus/TUI items."
        ctaLabel="Docs"
        dismissible={false}
      />
    ),
  },
  {
    slug: "animated-number",
    kind: "ui",
    category: "display",
    title: "AnimatedNumber",
    descriptionEn: "Tabular-nums rolling numeric counter with prefix, suffix, and reduced-motion support.",
    descriptionVi: "Con số kỹ thuật tabular-nums chuyển động mượt kèm tiền tố/hậu tố.",
    jsx: `<AnimatedNumber value={104} prefix="#" suffix=" ITEMS" />`,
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
    render: () => <Progress label="REGISTRY COVERAGE" value={100} segmented />,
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
    jsx: `<Breadcrumbs items={[{ label: "FORMA" }, { label: "REGISTRY" }, { label: "V2.0" }]} />`,
    render: () => (
      <Breadcrumbs
        items={[
          { label: "FORMA" },
          { label: "CATALOG" },
          { label: "104 ITEMS" },
        ]}
      />
    ),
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
    render: () => (
      <Dialog>
        <DialogTrigger render={<Button size="sm" variant="primary" />}>
          Open Dialog
        </DialogTrigger>
        <DialogContent
          index="MODAL · 01"
          title="Swiss Architectural Dialog"
          description="Built on @base-ui/react/dialog with crisp focus trapping."
        >
          <p className="text-sm text-[var(--forma-muted)]">
            Every border and surface adapts instantly across all 5 movements.
          </p>
        </DialogContent>
      </Dialog>
    ),
  },
  {
    slug: "alert-dialog",
    kind: "ui",
    category: "overlays",
    title: "AlertDialog",
    descriptionEn: "High-contrast confirmation gate for destructive or irreversible actions.",
    descriptionVi: "Hộp thoại xác nhận hành động quan trọng có độ tương phản cao.",
    jsx: `<AlertDialog><AlertDialogTrigger render={<Button variant="danger" />}>Reset</AlertDialogTrigger><AlertDialogContent title="Reset tokens?" /></AlertDialog>`,
    render: () => (
      <AlertDialog>
        <AlertDialogTrigger render={<Button size="sm" variant="danger" />}>
          Open AlertDialog
        </AlertDialogTrigger>
        <AlertDialogContent
          title="Reset workspace tokens?"
          description="Demonstrates a strict confirmation gate built on Base UI."
        />
      </AlertDialog>
    ),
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
    render: () => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button size="sm" variant="outline" />}>
          Actions Menu ▾
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem shortcut="⌘E">Export DIN SVG</DropdownMenuItem>
          <DropdownMenuItem shortcut="G">Toggle Grid</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem danger shortcut="⌫">Reset Stage</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
  {
    slug: "context-menu",
    kind: "ui",
    category: "overlays",
    title: "ContextMenu",
    descriptionEn: "Crisp bordered right-click architectural menu built on @base-ui/react/context-menu.",
    descriptionVi: "Menu chuột phải kẻ khung sắc gọn xây dựng trên @base-ui/react/context-menu.",
    jsx: `<ContextMenu><ContextMenuTrigger>Right-click area</ContextMenuTrigger><ContextMenuContent><ContextMenuItem shortcut="⌘C">Copy Token</ContextMenuItem></ContextMenuContent></ContextMenu>`,
    render: () => (
      <ContextMenu>
        <ContextMenuTrigger>
          <div className="forma-panel forma-mono cursor-context-menu border border-dashed border-[var(--forma-border)] px-4 py-4 text-center text-xs font-bold uppercase text-[var(--forma-muted)]">
            RIGHT-CLICK INSIDE THIS SWISS ZONE
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem shortcut="⌘C">Copy Component JSX</ContextMenuItem>
          <ContextMenuItem shortcut="G">Inspect 12-Col Grid</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem danger shortcut="⌫">Clear Selection</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
];
