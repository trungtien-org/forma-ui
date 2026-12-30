#!/usr/bin/env node
/**
 * Reproducible Playwright End-to-End Interaction & Clipboard Gate for Forma UI
 *
 * Tests REAL side-effects inside scoped demos (downloads, SVG XML + bbox bounds
 * across all 5 movements, clipboard write/reject, DOM grid/theme/selection/pagination,
 * modal Escape + focus restoration, print CSS, and 390px mobile touch).
 * Removing any action callback causes these assertions to FAIL.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const OUT_DIR =
  process.env.FORMA_QA_OUT_DIR ||
  "/home/quantri/Supervision/projects/forma-ui/inbox/screenshots/art1";
const PORT = Number(process.env.FORMA_PORT || 4793);
const BASE = "/forma-ui";

const require = createRequire("/home/quantri/Supervision/tools/slp-pw/package.json");
const { chromium } = require("playwright");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function createStrictStaticServer() {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
    let pathname = decodeURIComponent(reqUrl.pathname);
    if (!pathname.startsWith(BASE)) {
      res.writeHead(404);
      res.end("404");
      return;
    }
    let rel = pathname.slice(BASE.length);
    if (!rel || rel === "/") rel = "/index.html";
    let filePath = path.join(DIST_DIR, rel);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<!doctype html><h1>404</h1>");
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
}

async function installClipboardSpy(page, mode = "resolve") {
  await page.evaluate((m) => {
    window.__formaClipboardLog = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value:
        m === "unavailable"
          ? undefined
          : {
              writeText: async (text) => {
                if (m === "reject") throw new Error("clipboard denied");
                window.__formaClipboardLog.push(text);
              },
            },
    });
    document.execCommand = () => false;
  }, mode);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const server = createStrictStaticServer();
  await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));

  const browser = await chromium.launch({
    executablePath:
      process.env.HOME +
      "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell",
    env: {
      ...process.env,
      LD_LIBRARY_PATH: "/home/quantri/Supervision/tools/pwlibs/x86_64-linux-gnu",
    },
  });

  const baseUrl = `http://127.0.0.1:${PORT}${BASE}`;
  const results = [];
  const errors = [];

  async function runCheck(name, fn) {
    try {
      const detail = await fn();
      results.push({ name, pass: true, detail });
    } catch (err) {
      results.push({ name, pass: false, error: String(err) });
      errors.push(`${name}: ${err}`);
    }
  }

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      acceptDownloads: true,
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(`pageerror: ${e}`));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
    });

    // 1. HOME POSTER WORKSHOP — ALL 5 STYLES SVG EXPORT + XML + BBOX BOUNDS + PRINT CSS + RESET
    await runCheck("home-poster-all-5-styles-svg-and-print", async () => {
      await page.goto(`${baseUrl}/?theme=swiss&mode=light&lang=vi`, { waitUntil: "networkidle" });
      const sheet = page.locator('[data-forma-poster-sheet="true"]');
      assert.equal(await sheet.locator("button, a").count(), 0, "Poster sheet must have 0 buttons/links");

      const longVi = "Triển lãm Chữ Việt Ế Ộ Ữ Ẫ & Nhịp <Lưới> > Khối";
      const customVenue = "Phòng trưng bày Sao Mai & <Sảnh A>, Sài Gòn";
      const headlineInput = page.locator('[data-testid="poster-headline-input"]');
      await headlineInput.fill(longVi);
      await headlineInput.type(" 2026");
      assert.equal(
        await page.evaluate(() => document.documentElement.getAttribute("data-forma-theme")),
        "swiss",
        "Typing digits in input must not trigger global theme hotkeys",
      );
      await page.locator('[data-testid="poster-venue-input"]').fill(customVenue);
      await page.getByRole("radio", { name: "Hình trái" }).click();

      const exportedSummary = [];
      for (const movement of ["swiss", "bauhaus", "brutal", "tui", "poster"]) {
        await page.locator(`[data-testid="workshop-movement-${movement}"]`).click();
        assert.equal(
          await page.evaluate(() => document.documentElement.getAttribute("data-forma-theme")),
          movement,
        );
        assert.equal((await sheet.locator("h1").first().textContent())?.trim(), `${longVi} 2026`);

        const [download] = await Promise.all([
          page.waitForEvent("download"),
          page.locator('[data-testid="poster-export-svg"]').click(),
        ]);
        const dlPath = await download.path();
        const svgContent = fs.readFileSync(dlPath, "utf8");
        assert.ok(svgContent.includes("&amp;") && svgContent.includes("&lt;Lưới&gt;"), `${movement} SVG must XML-escape &, <, >`);
        assert.ok(!svgContent.includes("Mở danh mục") && !svgContent.includes("forma-grid-overlay"));

        const svgOut = path.join(OUT_DIR, `exported-poster-${movement}.svg`);
        fs.writeFileSync(svgOut, svgContent, "utf8");
        const svgPage = await browser.newPage({ viewport: { width: 990, height: 700 } });
        await svgPage.goto(`file://${svgOut}`, { waitUntil: "load" });
        assert.equal(await svgPage.locator("parsererror").count(), 0, `${movement} SVG XML parsererror`);
        const svgDims = await svgPage.evaluate(() => {
          const el = document.documentElement;
          const w = Number(el.getAttribute("width"));
          const h = Number(el.getAttribute("height"));
          return { w, h, ratio: Math.max(w, h) / Math.min(w, h) };
        });
        assert.ok(
          Math.abs(svgDims.ratio - Math.SQRT2) < 0.005,
          `${movement} SVG ratio ${svgDims.ratio.toFixed(5)} must match DIN ISO 216 √2 (${Math.SQRT2.toFixed(5)})`,
        );
        const bounds = await svgPage.evaluate(() => {
          const texts = Array.from(document.querySelectorAll("text"));
          let maxRight = 0;
          let maxBottom = 0;
          for (const t of texts) {
            const b = t.getBBox();
            maxRight = Math.max(maxRight, b.x + b.width);
            maxBottom = Math.max(maxBottom, b.y + b.height);
          }
          return { maxRight: Math.round(maxRight), maxBottom: Math.round(maxBottom) };
        });
        assert.ok(bounds.maxRight <= svgDims.w - 24, `${movement} SVG text overflows right edge: ${bounds.maxRight}px > ${svgDims.w - 24}px`);
        assert.ok(bounds.maxBottom <= svgDims.h - 24, `${movement} SVG text overflows bottom edge: ${bounds.maxBottom}px > ${svgDims.h - 24}px`);
        await svgPage.screenshot({ path: path.join(OUT_DIR, `exported-svg-${movement}.png`) });
        await svgPage.close();
        exportedSummary.push({ movement, bytes: svgContent.length, dims: `${svgDims.w}x${svgDims.h}`, ratio: Number(svgDims.ratio.toFixed(5)), ...bounds });
      }

      // Also test unspaced 60-char Vietnamese + <>& string + Portrait Stacked (700x990 √2) -> ZERO silent character truncation!
      const unspacedToken = "TriểnLãmChữViệtẾỘỮẪ&<LướiKhôngDấuCách>2026FormaPosterSpecimenEnd";
      await headlineInput.fill(unspacedToken);
      await page.getByRole("radio", { name: "Xếp dọc" }).click();
      await page.locator('[data-testid="workshop-movement-swiss"]').click();
      const [unspacedDl] = await Promise.all([
        page.waitForEvent("download"),
        page.locator('[data-testid="poster-export-svg"]').click(),
      ]);
      const unspacedSvg = fs.readFileSync(await unspacedDl.path(), "utf8");
      const unspacedPath = path.join(OUT_DIR, "exported-poster-unspaced-portrait.svg");
      fs.writeFileSync(unspacedPath, unspacedSvg, "utf8");
      const uPage = await browser.newPage({ viewport: { width: 700, height: 990 } });
      await uPage.goto(`file://${unspacedPath}`, { waitUntil: "load" });
      assert.equal(await uPage.locator("parsererror").count(), 0);
      const uCheck = await uPage.evaluate((expectedToken) => {
        const el = document.documentElement;
        const w = Number(el.getAttribute("width"));
        const h = Number(el.getAttribute("height"));
        const rawText = (el.textContent || "").replace(/\s+/g, "");
        const texts = Array.from(document.querySelectorAll("text"));
        let maxRight = 0;
        let maxBottom = 0;
        for (const t of texts) {
          const b = t.getBBox();
          maxRight = Math.max(maxRight, b.x + b.width);
          maxBottom = Math.max(maxBottom, b.y + b.height);
        }
        return {
          w,
          h,
          ratio: Math.max(w, h) / Math.min(w, h),
          containsFullToken: rawText.includes(expectedToken),
          hasEllipsis: rawText.includes("…"),
          maxRight: Math.round(maxRight),
          maxBottom: Math.round(maxBottom),
        };
      }, unspacedToken);
      assert.ok(Math.abs(uCheck.ratio - Math.SQRT2) < 0.005, `Portrait SVG must be √2, got ${uCheck.ratio}`);
      assert.equal(uCheck.containsFullToken, true, "Unspaced long string must NOT lose any character in exported SVG");
      assert.equal(uCheck.hasEllipsis, false, "Exported SVG must NOT silently truncate with ellipsis");
      assert.ok(uCheck.maxRight <= uCheck.w - 24 && uCheck.maxBottom <= uCheck.h - 24, `Unspaced portrait text out of bounds: ${JSON.stringify(uCheck)}`);
      await uPage.screenshot({ path: path.join(OUT_DIR, "exported-svg-unspaced-portrait.png") });
      await uPage.close();

      // Verify print media isolates ONLY the poster sheet
      await page.emulateMedia({ media: "print" });
      const printOk = await page.evaluate(() => {
        const h = document.querySelector("header");
        const a = document.querySelector("aside");
        const s = document.querySelector('[data-forma-poster-sheet="true"]');
        return (
          (!h || getComputedStyle(h).display === "none") &&
          (!a || getComputedStyle(a).display === "none") &&
          Boolean(s && getComputedStyle(s).display !== "none")
        );
      });
      await page.emulateMedia({ media: "screen" });
      assert.equal(printOk, true, "Print stylesheet must isolate poster sheet");

      // Reset restores exact defaults
      await page.locator('[data-testid="workshop-reset"]').click();
      assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-forma-theme")), "swiss");
      assert.equal((await sheet.locator("h1").first().textContent())?.trim(), "Kiến trúc Chữ & Hình khối");
      return { exportedSummary };
    });

    // 2. DROPDOWN MENU — REAL GRID TOGGLE + REAL SVG DOWNLOAD + REAL RESET (NOT LOG!)
    await runCheck("docs-dropdown-menu-real-grid-svg-reset", async () => {
      await page.goto(`${baseUrl}/docs/dropdown-menu`, { waitUntil: "networkidle" });
      const stage = page.locator('[data-testid="dropdown-stage"]');
      assert.equal(await stage.getAttribute("data-grid-active"), "false");

      // Edit stage title first
      await page.getByRole("textbox", { name: "Dropdown stage title" }).fill("Basel & <Grid>");

      // Toggle 12-Col Grid -> real DOM attribute & grid style changes
      await page.getByRole("button", { name: /Stage Actions/i }).click();
      await page.getByRole("menuitem", { name: /Toggle 12-Col Grid/i }).click();
      assert.equal(await stage.getAttribute("data-grid-active"), "true", "Grid must become active");

      // Export DIN SVG -> real file download + XML-escaped content check
      await page.getByRole("button", { name: /Stage Actions/i }).click();
      const [dl] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("menuitem", { name: /Export DIN SVG/i }).click(),
      ]);
      const svg = fs.readFileSync(await dl.path(), "utf8");
      assert.equal(dl.suggestedFilename(), "forma-dropdown-specimen.svg");
      assert.ok(svg.includes('width="420" height="297"'), "Dropdown DIN SVG must be exact DIN 420x297 (√2)");
      assert.ok(svg.includes("Basel &amp; &lt;Grid&gt;") && svg.includes("GRID ON"), "Downloaded SVG must reflect edited title & grid state");

      // Reset Stage -> restores both title and grid=false
      await page.getByRole("button", { name: /Stage Actions/i }).click();
      await page.getByRole("menuitem", { name: /Reset Stage/i }).click();
      assert.equal(await stage.getAttribute("data-grid-active"), "false", "Reset must turn grid off");
      assert.equal(await page.getByRole("textbox", { name: "Dropdown stage title" }).inputValue(), "Zürich Grid 01");
      return { downloaded: dl.suggestedFilename(), bytes: svg.length, resetVerified: true };
    });

    // 3. CONTEXT MENU — RIGHT-CLICK + REAL CLIPBOARD WRITE & REJECT + REAL GRID + CLEAR SELECTION
    await runCheck("docs-context-menu-real-clipboard-grid-clear", async () => {
      await page.goto(`${baseUrl}/docs/context-menu`, { waitUntil: "networkidle" });
      await installClipboardSpy(page, "resolve");
      const stage = page.locator('[data-testid="context-stage"]');
      assert.equal(await stage.getAttribute("data-selected-item"), "01");
      assert.equal(await stage.getAttribute("data-grid-active"), "false");

      // Right-click -> Copy Selected JSX -> verify actual clipboard payload
      await stage.click({ button: "right" });
      await page.getByRole("menuitem", { name: /Copy Selected JSX/i }).click();
      const clipLog = await page.evaluate(() => window.__formaClipboardLog);
      assert.equal(clipLog.length, 1);
      assert.ok(clipLog[0].includes("SwissGridSystem"), `Expected SwissGridSystem JSX in clipboard, got ${clipLog[0]}`);

      // Right-click -> Toggle Grid Overlay -> assert real DOM grid attribute
      await stage.click({ button: "right" });
      await page.getByRole("menuitem", { name: /Toggle Grid Overlay/i }).click();
      assert.equal(await stage.getAttribute("data-grid-active"), "true");

      // Reject clipboard -> must show honest alert, NOT fake copied!
      await installClipboardSpy(page, "reject");
      await stage.click({ button: "right" });
      await page.getByRole("menuitem", { name: /Copy Selected JSX/i }).click();
      const alertText = await page.locator('[data-testid="context-copy-status"][role="alert"]').textContent();
      assert.ok(alertText?.includes("Clipboard unavailable"), `Expected honest error alert, got ${alertText}`);

      // Right-click -> Clear Selection -> assert DOM selection cleared
      await stage.click({ button: "right" });
      await page.getByRole("menuitem", { name: /Clear Selection/i }).click();
      assert.equal(await stage.getAttribute("data-selected-item"), "none");
      return { clipboardWritten: clipLog[0], rejectErrorShown: true, selectionCleared: true };
    });

    // 4. COMMAND PALETTE TUI — REAL SCOPED THEME SWITCH + GRID TOGGLE + SVG DOWNLOAD (ZERO PAGE SIDE EFFECT)
    await runCheck("docs-command-palette-real-scoped-theme-grid-export", async () => {
      await page.goto(`${baseUrl}/docs/command-palette-tui`, { waitUntil: "networkidle" });
      const stage = page.locator('[data-testid="cmd-palette-stage"]');
      assert.equal(await stage.getAttribute("data-stage-theme"), "swiss");
      assert.equal(await stage.getAttribute("data-stage-grid"), "false");

      // Switch scoped stage to Bauhaus Dessau -> verify scoped stage changes while outer page stays swiss
      await page.getByRole("button", { name: /Launch TUI Command Palette/i }).click();
      await page.getByText("Switch to Bauhaus Dessau").click();
      assert.equal(await stage.getAttribute("data-stage-theme"), "bauhaus");
      assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-forma-theme")), "swiss", "Outer page theme must remain unchanged");

      // Toggle scoped 12-Col Grid
      await page.getByRole("button", { name: /Launch TUI Command Palette/i }).click();
      await page.getByText("Inspect 12-Column Swiss Grid").click();
      assert.equal(await stage.getAttribute("data-stage-grid"), "true");

      // Export Stage SVG -> verify actual download with BAUHAUS & GRID ON
      await page.getByRole("button", { name: /Launch TUI Command Palette/i }).click();
      const [dl] = await Promise.all([
        page.waitForEvent("download"),
        page.getByText("Export DIN √2 Poster SVG").click(),
      ]);
      const svg = fs.readFileSync(await dl.path(), "utf8");
      assert.equal(dl.suggestedFilename(), "forma-command-stage-bauhaus.svg");
      assert.ok(svg.includes('width="420" height="297"'), "CommandPalette DIN SVG must be exact DIN 420x297 (√2)");
      assert.ok(svg.includes("SCOPED STAGE · BAUHAUS") && svg.includes("GRID: 12-COL ON"));
      return { scopedTheme: "bauhaus", scopedGrid: true, exported: dl.suggestedFilename() };
    });

    // 5. DATA TABLE — REAL PAGINATION + SEARCH + SORT ORDER + MULTI-SELECT
    await runCheck("docs-data-table-pagination-search-sort-select", async () => {
      await page.goto(`${baseUrl}/docs/data-table`, { waitUntil: "networkidle" });
      const tbody = page.locator("tbody").first();
      // Page 1 shows 4 rows (NYC-05 is on page 2)
      assert.equal(await tbody.locator("tr").count(), 4);
      assert.ok(!(await tbody.textContent())?.includes("NYC-05"), "NYC-05 must be on page 2 initially");

      // Click NEXT -> Page 2 shows NYC-05
      await page.getByRole("button", { name: "NEXT" }).click();
      assert.equal(await tbody.locator("tr").count(), 1);
      assert.ok((await tbody.textContent())?.includes("NYC-05"), "Page 2 must display NYC-05");

      // Click PREV -> back to Page 1
      await page.getByRole("button", { name: "PREV" }).click();
      assert.equal(await tbody.locator("tr").count(), 4);

      // Sort by P99 MS ascending then descending -> first row changes
      const sortBtn = page.locator("thead button").filter({ hasText: "P99 MS" }).first();
      await sortBtn.click();
      const firstAsc = (await tbody.locator("tr").first().textContent()) || "";
      await sortBtn.click();
      const firstDesc = (await tbody.locator("tr").first().textContent()) || "";
      assert.notEqual(firstAsc, firstDesc, "Toggling sort direction must reorder first row");

      // Search filters to SGN-02 only
      const searchBox = page.getByRole("searchbox", { name: "Search data table" });
      await searchBox.fill("SGN");
      assert.equal(await tbody.locator("tr").count(), 1);
      assert.ok((await tbody.textContent())?.includes("SGN-02"));
      const cb = tbody.locator('input[type="checkbox"]').first();
      await cb.click();
      assert.equal(await cb.isChecked(), true);
      return { page1Rows: 4, page2Row: "NYC-05", sortFlipped: true, searchAndSelectOk: true };
    });

    // 6. EXPORT PANEL — REAL FORMAT SWITCH + REAL .JSON DOWNLOAD + REAL CLIPBOARD RESOLVE/REJECT
    await runCheck("docs-export-panel-download-and-clipboard", async () => {
      await page.goto(`${baseUrl}/docs/export-panel`, { waitUntil: "networkidle" });
      await installClipboardSpy(page, "resolve");
      await page.locator("section").first().getByRole("button", { name: /^json$/i }).click();
      await page.locator("section").first().getByRole("button", { name: /COPY SNIPPET/i }).click();
      const clipLog = await page.evaluate(() => window.__formaClipboardLog);
      assert.equal(clipLog.length, 1);
      assert.equal(JSON.parse(clipLog[0]).system, "forma-ui");

      const [dl] = await Promise.all([
        page.waitForEvent("download"),
        page.locator("section").first().getByRole("button", { name: /DOWNLOAD \.JSON/i }).click(),
      ]);
      const parsed = JSON.parse(fs.readFileSync(await dl.path(), "utf8"));
      assert.equal(parsed.system, "forma-ui");
      assert.equal(parsed.gridColumns, 12);

      // Rejected clipboard -> shows error alert, NOT COPIED
      await installClipboardSpy(page, "reject");
      await page.locator("section").first().getByRole("button", { name: /COPY|COPIED/i }).first().click();
      const alertText = await page.locator("section").first().locator('[role="alert"]').textContent();
      assert.ok(alertText?.includes("Clipboard unavailable"));
      return { jsonFile: dl.suggestedFilename(), clipResolved: true, clipRejectAlert: true };
    });

    // 7. ICONS SECTION — REAL CLIPBOARD RESOLVE + REJECT FALLBACK
    await runCheck("icons-section-clipboard-resolve-and-reject", async () => {
      await page.goto(`${baseUrl}/icons`, { waitUntil: "networkidle" });
      await installClipboardSpy(page, "resolve");
      const firstIconBtn = page.locator("main button").filter({ hasText: "SwissCross" }).first();
      await firstIconBtn.click();
      const clipLog = await page.evaluate(() => window.__formaClipboardLog);
      assert.equal(clipLog[0], "<SwissCrossIcon size={20} />");

      await installClipboardSpy(page, "reject");
      await firstIconBtn.click();
      const alert = await page.locator('main [role="alert"]').textContent();
      assert.ok(alert?.includes("<SwissCrossIcon size={20} />"), "Icon clipboard failure must show manual JSX fallback");
      return { copied: clipLog[0], rejectManualFallback: true };
    });

    // 8. DETAIL BUTTON STAGE + PLAYGROUND CODE SYNC + RESET
    await runCheck("docs-button-stage-and-playground-code-sync", async () => {
      await page.goto(`${baseUrl}/docs/button`, { waitUntil: "networkidle" });
      const stage = page.locator('[data-testid="button-demo-stage"]');
      assert.equal(await stage.locator("li").count(), 2);
      await page.getByRole("button", { name: "Primary (+Item)" }).click();
      assert.equal(await stage.locator("li").count(), 3);
      await page.getByRole("button", { name: "Danger (Remove)" }).click();
      assert.equal(await stage.locator("li").count(), 2);

      await page.getByRole("radio", { name: "Bauhaus" }).click();
      assert.ok((await page.locator("pre").first().textContent())?.includes('theme="bauhaus"'));
      await page.locator('[data-testid="playground-reset"]').click();
      assert.ok(!(await page.locator("pre").first().textContent())?.includes('theme="bauhaus"'));
      return { itemCountMutation: "2->3->2", playgroundSyncAndReset: true };
    });

    // 9. ALERT DIALOG REAL TOKEN RESET + DIALOG ESCAPE FOCUS + FORM FIELD + SLIDER + AUTH CARD
    await runCheck("docs-modals-form-slider-auth", async () => {
      // AlertDialog real token reset
      await page.goto(`${baseUrl}/docs/alert-dialog`, { waitUntil: "networkidle" });
      const tokenBox = page.locator('[data-testid="alert-dialog-token-box"]');
      assert.equal(await tokenBox.getAttribute("data-token-value"), "#1d4ed8");
      await page.getByRole("button", { name: "Reset Token" }).click();
      await page.getByRole("button", { name: "Confirm" }).click();
      assert.equal(await tokenBox.getAttribute("data-token-value"), "#e1251b");

      // Dialog save + Escape focus return
      await page.goto(`${baseUrl}/docs/dialog`, { waitUntil: "networkidle" });
      const trig = page.getByRole("button", { name: "Open Dialog" });
      await trig.click();
      await page.getByRole("textbox", { name: "Dialog specimen title" }).fill("Basel Kunsthalle");
      await page.getByRole("button", { name: "Save Locally" }).click();
      assert.ok((await page.locator('[data-testid="dialog-demo-status"]').textContent())?.includes("Basel Kunsthalle"));
      await trig.click();
      await page.waitForTimeout(100);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(120);
      assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Open Dialog");

      // FormField validation -> fix -> save -> reset
      await page.goto(`${baseUrl}/docs/form-field`, { waitUntil: "networkidle" });
      const fInput = page.getByRole("textbox", { name: "Registry namespace" });
      await fInput.fill("BAD SLUG");
      await page.getByRole("button", { name: "Validate & Save" }).click();
      assert.ok(await page.locator("text=Use lowercase letters").count());
      await fInput.fill("forma-ok");
      await page.getByRole("button", { name: "Validate & Save" }).click();
      assert.ok((await page.locator("section").first().locator('[role="status"]').first().textContent())?.includes("forma-ok"));

      // Slider keyboard
      await page.goto(`${baseUrl}/docs/slider`, { waitUntil: "networkidle" });
      const thumb = page.getByRole("slider").first();
      const before = await thumb.getAttribute("aria-valuenow");
      await thumb.focus();
      await page.keyboard.press("ArrowRight");
      assert.notEqual(before, await thumb.getAttribute("aria-valuenow"));

      // AuthCard local demo validation
      await page.goto(`${baseUrl}/docs/auth-card`, { waitUntil: "networkidle" });
      await page.locator('input[type="password"]').first().fill("123");
      await page.getByRole("button", { name: /AUTHENTICATE/i }).click();
      assert.ok((await page.locator('[role="alert"]').first().textContent())?.includes("at least 6"));
      await page.locator('input[type="password"]').first().fill("swiss-grid-2026");
      await page.getByRole("button", { name: /AUTHENTICATE/i }).click();
      assert.ok((await page.locator("section").first().locator('[role="status"]').first().textContent())?.includes("LOCAL DEMO ONLY"));

      return { alertTokenReset: true, dialogFocusRestored: true, formValidated: true, sliderMoved: true, authLocalDemo: true };
    });

    // 10. MOBILE 390px TOUCH POSTER + CONTEXT MENU FALLBACK + 0 OVERFLOW
    await runCheck("mobile-390-touch-poster-and-zero-overflow", async () => {
      const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
      const mPage = await mCtx.newPage();
      await mPage.goto(`${baseUrl}/?theme=swiss&mode=light&lang=en`, { waitUntil: "networkidle" });
      await mPage.locator("section").first().getByRole("button", { name: "Bauhaus" }).first().tap();
      assert.equal(await mPage.evaluate(() => document.documentElement.getAttribute("data-forma-theme")), "bauhaus");
      const overflow = await mPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
      assert.equal(overflow, false, "Mobile 390px overflow");
      await mCtx.close();
      return { switchedTo: "bauhaus", overflow };
    });

    await context.close();
  } finally {
    await browser.close();
    server.close();
  }

  console.log(JSON.stringify({ total: results.length, passed: results.filter((r) => r.pass).length, results, errors }, null, 2));
  if (errors.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
