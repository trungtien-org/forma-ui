import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CodeBlock,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogContent,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Kbd,
  Label,
  Pagination,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioItem,
  ScrollArea,
  Select,
  Separator,
  Sheet,
  SheetContent,
  SheetTrigger,
  Skeleton,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipProvider,
  ToastStack,
  useFormaToast,
} from "forma-ui";
import { COPY, type Locale } from "../i18n";

export function ComponentsSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [sliderVal, setSliderVal] = React.useState(68);
  const [page, setPage] = React.useState(2);
  const [region, setRegion] = React.useState("zrh");
  const [gridChecked, setGridChecked] = React.useState(true);
  const [strictMode, setStrictMode] = React.useState(true);
  const { toasts, push, dismiss } = useFormaToast();

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 border-b border-[var(--forma-border)] pb-5">
          <Badge variant="accent">32 BASE UI + 18 BLOCKS</Badge>
          <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
            {t.componentsTitle}
          </h1>
          <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
            {t.componentsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 01 Actions & Badges */}
          <Card index="01">
            <CardHeader>
              <CardTitle>Button, Badge &amp; Kbd</CardTitle>
              <CardDescription>
                {locale === "vi"
                  ? "Phản hồi nhấn vật lý, phím tắt TUI và nhãn phân loại sắc nét."
                  : "Physical press physics, TUI shortcut hints, and crisp status pills."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" shortcut="↵">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="tertiary">Tertiary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <Separator />
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent" dot>SWISS</Badge>
                <Badge variant="secondary">BAUHAUS</Badge>
                <Badge variant="tertiary">BRUTAL</Badge>
                <Badge variant="success">PASS</Badge>
                <Badge variant="warning">HOLD 1.5s</Badge>
                <Badge variant="danger">ALERT</Badge>
                <Kbd>⌘K</Kbd>
                <Kbd inverted>J/K</Kbd>
              </div>
            </CardContent>
          </Card>

          {/* 02 Form Controls */}
          <Card index="02">
            <CardHeader>
              <CardTitle>Input, Textarea, Select &amp; Toggles</CardTitle>
              <CardDescription>
                {locale === "vi"
                  ? "Điều khiển biểu mẫu chuẩn tiếp cận @base-ui/react."
                  : "Accessible @base-ui/react form controls locked to the Forma baseline."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label index="A1" htmlFor="demo-name">
                    {locale === "vi" ? "Tên dự án" : "Project Name"}
                  </Label>
                  <Input
                    id="demo-name"
                    defaultValue={locale === "vi" ? "Hệ thống Lưới Thụy Sĩ" : "Forma Swiss Grid"}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label index="A2">Region</Label>
                  <Select
                    aria-label="Select region"
                    value={region}
                    onValueChange={setRegion}
                    options={[
                      { value: "zrh", label: "Zürich HB", meta: "EU-C" },
                      { value: "sgn", label: "Saigon Edge", meta: "AP-S" },
                      { value: "tyo", label: "Tokyo Mesh", meta: "AP-E" },
                    ]}
                  />
                </div>
              </div>
              <Textarea
                rows={2}
                defaultValue="12-column mathematical grid with zero bloat and bilingual EN/VI grotesque typography."
              />
              <div className="flex flex-wrap items-center gap-5">
                <Checkbox
                  checked={gridChecked}
                  onCheckedChange={setGridChecked}
                  label={locale === "vi" ? "Khóa lưới 12 cột" : "Snap to 12-col grid"}
                />
                <Switch
                  checked={strictMode}
                  onCheckedChange={setStrictMode}
                  label={locale === "vi" ? "Kiểm tra tương phản" : "Strict WCAG"}
                />
              </div>
            </CardContent>
          </Card>

          {/* 03 Radio, Slider & Progress */}
          <Card index="03">
            <CardHeader>
              <CardTitle>RadioGroup, Slider &amp; Progress</CardTitle>
              <CardDescription>
                {locale === "vi"
                  ? "Thước đo hiệu chuẩn và thanh tiến độ phân đoạn."
                  : "Calibrated geometric gauges and segmented indicators."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <RadioGroup defaultValue="din">
                <RadioItem
                  value="din"
                  label="DIN ISO 216 (1 : 1.414)"
                  description="Müller-Brockmann standard poster proportion"
                />
                <RadioItem
                  value="phi"
                  label="Golden Section (1 : 1.618)"
                  description="Classical architectural harmonic balance"
                />
              </RadioGroup>
              <Slider
                label="GRID TENSION"
                value={sliderVal}
                onValueChange={(v) => setSliderVal(Array.isArray(v) ? v[0] : v)}
                min={0}
                max={100}
              />
              <Progress label="BUILD PIPELINE" value={sliderVal} segmented />
            </CardContent>
          </Card>

          {/* 04 Overlays: Dialog, Sheet, AlertDialog, Popover, Menu, Tooltip, Toast */}
          <Card index="04">
            <CardHeader>
              <CardTitle>Overlays, Menus &amp; Notifications</CardTitle>
              <CardDescription>
                {locale === "vi"
                  ? "Dialog, Sheet trượt ngang, Popover, Tooltip, Menu và Toast."
                  : "Accessible Base UI dialogs, slide-over sheets, popovers, dropdown menus, and live toasts."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Dialog>
                  <DialogTrigger render={<Button size="sm" variant="primary" />}>
                    Open Dialog
                  </DialogTrigger>
                  <DialogContent
                    index="MODAL · 01"
                    title="Swiss Architectural Dialog"
                    description="Built on @base-ui/react/dialog with crisp focus containment."
                  >
                    <p className="text-sm text-[var(--forma-muted)]">
                      Every border, shadow, and typography metric adapts automatically when switching movements.
                    </p>
                  </DialogContent>
                </Dialog>

                <Sheet>
                  <SheetTrigger render={<Button size="sm" variant="outline" />}>
                    Open Sheet
                  </SheetTrigger>
                  <SheetContent
                    title="Inspector Drawer"
                    subtitle="FORMA SHEET"
                  >
                    <p className="text-sm text-[var(--forma-muted)]">
                      Slide-over architectural drawer ideal for token inspectors, command details, and filter panels.
                    </p>
                  </SheetContent>
                </Sheet>

                <AlertDialog>
                  <AlertDialogTrigger render={<Button size="sm" variant="danger" />}>
                    Alert Dialog
                  </AlertDialogTrigger>
                  <AlertDialogContent
                    title="Reset workspace tokens?"
                    description="This demonstrates a high-contrast destructive confirmation gate."
                    onConfirm={() =>
                      push({
                        title: "Action Confirmed",
                        description: "AlertDialog callback executed cleanly.",
                        tone: "success",
                      })
                    }
                  />
                </AlertDialog>

                <Popover>
                  <PopoverTrigger render={<Button size="sm" variant="secondary" />}>
                    Popover
                  </PopoverTrigger>
                  <PopoverContent>
                    <div className="forma-mono text-xs font-bold text-[var(--forma-accent)] mb-1">
                      TOKEN METRICS
                    </div>
                    <p className="text-xs text-[var(--forma-muted)]">
                      Anchored directly to trigger via Base UI floating positioner.
                    </p>
                  </PopoverContent>
                </Popover>

                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button size="sm" variant="outline" />}>
                    Menu ▾
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem shortcut="⌘E">Export SVG</DropdownMenuItem>
                    <DropdownMenuItem shortcut="⌘G">Toggle Grid</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem danger shortcut="⌫">Clear Stage</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Tooltip content="Trigger live toast notification">
                  <Button
                    size="sm"
                    variant="tertiary"
                    onClick={() =>
                      push({
                        title: locale === "vi" ? "Đã đồng bộ Registry" : "Registry Synced",
                        description: "53 items verified · zero drift",
                        tone: "info",
                      })
                    }
                  >
                    Fire Toast
                  </Button>
                </Tooltip>
              </div>

              <Alert
                tone="accent"
                code="SPEC 04"
                title={locale === "vi" ? "Không phụ thuộc nền tảng ngoài" : "Zero Runtime Bloat"}
              >
                {locale === "vi"
                  ? "Mọi lớp overlay dùng @base-ui/react nguyên bản kèm CSS biến --forma-* thuần."
                  : "All overlay primitives run on @base-ui/react styled purely with --forma-* CSS tokens."}
              </Alert>
            </CardContent>
          </Card>

          {/* 05 Tabs, Accordion, Collapsible */}
          <Card index="05">
            <CardHeader>
              <CardTitle>Tabs, Accordion &amp; Collapsible</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Tabs defaultValue="install">
                <TabsList>
                  <TabsTrigger value="install">NPM</TabsTrigger>
                  <TabsTrigger value="cli">CLI</TabsTrigger>
                  <TabsTrigger value="shadcn">SHADCN</TabsTrigger>
                </TabsList>
                <TabsContent value="install">
                  <CodeBlock
                    language="bash"
                    showLineNumbers={false}
                    code={`npm install forma-ui`}
                  />
                </TabsContent>
                <TabsContent value="cli">
                  <CodeBlock
                    language="bash"
                    showLineNumbers={false}
                    code={`npx @forma-ui/cli add split-flap-board swiss-railway-clock`}
                  />
                </TabsContent>
                <TabsContent value="shadcn">
                  <CodeBlock
                    language="bash"
                    showLineNumbers={false}
                    code={`npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json`}
                  />
                </TabsContent>
              </Tabs>

              <Accordion defaultValue={["a1"]}>
                <AccordionItem value="a1">
                  <AccordionTrigger index="01">
                    {locale === "vi"
                      ? "Tại sao không dùng thẩm mỹ pixel art?"
                      : "Why a non-pixel graphic architecture?"}
                  </AccordionTrigger>
                  <AccordionContent>
                    {locale === "vi"
                      ? "Forma UI tập trung vào độ chính xác vector, lưới 12 cột Thụy Sĩ, hình học Bauhaus và hiệu suất đọc dữ liệu cực cao cho sản phẩm chuyên nghiệp."
                      : "Forma UI prioritizes vector precision, 12-column Swiss grids, Bauhaus geometry, and ultra-fast data scanning for modern engineering & design apps."}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="a2">
                  <AccordionTrigger index="02">
                    {locale === "vi"
                      ? "Hỗ trợ tiếng Việt song ngữ như thế nào?"
                      : "How is bilingual EN/VI typography handled?"}
                  </AccordionTrigger>
                  <AccordionContent>
                    Space Grotesk + Be Vietnam Pro + IBM Plex Mono prevent diacritic collisions at every density.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* 06 Navigation, Avatar, ScrollArea, Skeleton */}
          <Card index="06">
            <CardHeader>
              <CardTitle>Breadcrumbs, Pagination, Avatar &amp; ScrollArea</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Breadcrumbs
                items={[
                  { label: "FORMA" },
                  { label: "REGISTRY" },
                  { label: "SPLIT-FLAP-BOARD" },
                ]}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Avatar fallback="JM" size="sm" />
                  <Avatar fallback="WK" size="md" shape="circle" />
                  <Avatar fallback="HB" size="lg" />
                </div>
                <Pagination page={page} totalPages={4} onPageChange={setPage} />
              </div>
              <Collapsible>
                <CollapsibleTrigger>
                  <span>DISCLOSURE · LOADING SKELETONS</span>
                  <span>▾</span>
                </CollapsibleTrigger>
                <CollapsibleContent className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                </CollapsibleContent>
              </Collapsible>
              <ScrollArea className="h-28 forma-inset p-3">
                <div className="forma-mono text-xs flex flex-col gap-1.5 text-[var(--forma-muted)]">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i}>
                      {String(i + 1).padStart(2, "0")} · FORMA_GRID_BASELINE_CHECK · OK
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="forma-mono text-[11px] text-[var(--forma-muted)]">
              <span>BASE UI v1 · STRICT TS</span>
              <span>PAGE 0{page}/04</span>
            </CardFooter>
          </Card>
        </div>

        <ToastStack items={toasts} onDismiss={dismiss} />
      </div>
    </TooltipProvider>
  );
}
