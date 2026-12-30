import {
  Alert,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
} from "@trungtien-org/forma-ui";
import { COPY, type Locale } from "../i18n";
import catalog from "../../../../skills/catalog.json";

export function SkillsMcpSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];

  return (
    <div className="flex flex-col gap-8">
      <div className="forma-section-head border-b border-[var(--forma-border)] pb-5">
        <Badge variant="accent">AI-NATIVE · SHADCN REGISTRY + STANDALONE CLI + MCP + SKILLS</Badge>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
          {t.skillsTitle}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
          {t.skillsSubtitle}
        </p>
      </div>

      <Alert
        tone="info"
        title={
          locale === "vi"
            ? "Thông báo phát hành gói @trungtien-org/*"
            : "Package Distribution Status (@trungtien-org/*)"
        }
      >
        {locale === "vi"
          ? "Cách cài chạy thật ngay lập tức là qua shadcn Registry JSON (bên dưới). Các gói @trungtien-org/forma-ui & @trungtien-org/forma-ui-cli (v2.4.0) hiện phân phối qua GitHub / local tarball và chưa publish lên npmjs.org — không chạy lệnh npm install forma-ui vì tên gói không scope trên npm thuộc dự án khác."
          : "Use shadcn Registry JSON below for immediate zero-clone installation. The scoped packages @trungtien-org/forma-ui & @trungtien-org/forma-ui-cli (v2.4.0) are currently distributed via GitHub / local tarball (not yet published on npmjs.org) — never run unscoped npm install forma-ui."}
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card index="01 · SHADCN">
          <CardHeader>
            <CardTitle>
              {locale === "vi"
                ? "Cài trực tiếp qua shadcn Registry (Chạy ngay 100%)"
                : "Direct shadcn Registry Install (Recommended)"}
            </CardTitle>
            <CardDescription>
              {locale === "vi"
                ? "Tự động kéo full-URL registryDependencies và chuyển đổi alias @/lib/forma/*, @/components/ui/forma/*."
                : "All 119 items ship with full-URL registryDependencies and rewritten @/lib/forma/* & @/components/ui/forma/* imports."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock
              language="bash"
              filename="terminal"
              code={`# 1. Install core provider + 5 movement CSS tokens
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json

# 2. Add any component, block, or template (119 items)
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/type-scale.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/layout-ruler.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/template-tui-portfolio.json

# 3. Registry Index & LLMs.txt
# https://trungtien-org.github.io/forma-ui/r/registry.json
# https://trungtien-org.github.io/forma-ui/llms.txt`}
            />
          </CardContent>
        </Card>

        <Card index="02 · MCP & CLI">
          <CardHeader>
            <CardTitle>
              Stdio MCP Server &amp; Standalone CLI (@trungtien-org/forma-ui-cli)
            </CardTitle>
            <CardDescription>
              {locale === "vi"
                ? "Đóng gói sẵn toàn bộ 119 registry JSON + 8 AI skills trong dist/assets/, chạy độc lập 100% ngoài monorepo từ bản build GitHub."
                : "Bundles all 119 registry JSONs + 8 AI skills inside dist/assets/ so CLI & MCP work 100% independently from any working directory."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <CodeBlock
              language="json"
              filename="mcp.json (local checkout)"
              code={`{
  "mcpServers": {
    "forma-ui": {
      "command": "node",
      "args": ["/path/to/forma-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}`}
            />
            <CodeBlock
              language="bash"
              filename="standalone-cli"
              showLineNumbers={false}
              code={`git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build
node packages/cli/dist/index.js list
node packages/cli/dist/index.js skill add swiss-grid split-flap-mechanics`}
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
          {locale === "vi"
            ? `Danh mục ${catalog.total} Modular AI Skills (forma-*)`
            : `${catalog.total} Modular AI Skills (forma-*)`}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {catalog.skills.map((skill, idx) => (
            <Card key={skill.name} index={`S${String(idx + 1).padStart(2, "0")}`}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={skill.kind === "executable" ? "accent" : "outline"}>
                    {skill.kind}
                  </Badge>
                  <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
                    {skill.name}
                  </span>
                </div>
                <CardTitle className="text-base">
                  {locale === "vi" ? skill.titleVi : skill.title}
                </CardTitle>
                <CardDescription>
                  {locale === "vi" ? skill.summaryVi : skill.summary}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <CodeBlock
                  language="bash"
                  showLineNumbers={false}
                  code={skill.installCommand}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
