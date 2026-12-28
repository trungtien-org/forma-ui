import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
} from "forma-ui";
import { COPY, type Locale } from "../i18n";
import catalog from "../../../../skills/catalog.json";

export function SkillsMcpSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 border-b border-[var(--forma-border)] pb-5">
        <Badge variant="accent">AI-NATIVE · REGISTRY + MCP + SKILLS</Badge>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
          {t.skillsTitle}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
          {t.skillsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card index="MCP">
          <CardHeader>
            <CardTitle>Stdio MCP Server (@forma-ui/cli mcp)</CardTitle>
            <CardDescription>
              {locale === "vi"
                ? "Kết nối trực tiếp với Claude Code, Cursor, Antigravity hoặc Codex để tra cứu component, token và sinh bảng Split-Flap."
                : "Wire directly into Claude Code, Cursor, Antigravity, or Codex with 8 live tools (list_components, get_component, list_themes_and_tokens, generate_split_flap_spec…)."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock
              language="json"
              filename="mcp.json"
              code={`{
  "mcpServers": {
    "forma-ui": {
      "command": "npx",
      "args": ["-y", "@forma-ui/cli", "mcp"]
    }
  }
}`}
            />
          </CardContent>
        </Card>

        <Card index="CLI">
          <CardHeader>
            <CardTitle>Dual Distribution (npm + shadcn Registry)</CardTitle>
            <CardDescription>
              {locale === "vi"
                ? "Cài đặt trọn gói hoặc kéo từng component JSON độc lập vào codebase."
                : "Install as a zero-config npm package or copy-paste shadcn-compatible /r/*.json items."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock
              language="bash"
              filename="terminal"
              code={`# 1. Standalone npm package
npm install forma-ui

# 2. Forma CLI (Registry + Skills)
npx @forma-ui/cli init
npx @forma-ui/cli add split-flap-board swiss-railway-clock
npx @forma-ui/cli skill add swiss-grid split-flap-mechanics

# 3. Direct shadcn registry JSON & llms.txt
# https://trungtien-org.github.io/forma-ui/r/registry.json
# https://trungtien-org.github.io/forma-ui/llms.txt`}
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
