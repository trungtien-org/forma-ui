# @trungtien-org/forma-ui

**Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster component library for React 19 & Tailwind CSS v4 (v2.2.0).**

## Installation

### Recommended (Works immediately via shadcn Registry)
```bash
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json
```

### Package Distribution Note
`@trungtien-org/forma-ui` is currently distributed via the GitHub repository and local tarballs (not yet published on npmjs.org). Do **not** run `npm install forma-ui` — that unscoped package name on npmjs belongs to an unrelated third-party project.

To pack or use from this repository:
```bash
git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build
```

## Five Graphic Movements (`data-forma-theme`)

| Movement | Theme ID | Visual Character |
|---|---|---|
| Swiss International Style | `swiss` | 1px hairlines, 0px corners, 12-col drafting grid, Signal Red `#E1251B` |
| Bauhaus Dessau | `bauhaus` | Warm Dessau paper, 2px ink framing, Kandinsky primary triad (`■ ▲ ●`), asymmetric blocks |
| Neo-Brutalism | `brutal` | 3px solid borders, hard offset shadows, calibrated glare-free Dark mode |
| High-Density TUI | `tui` | `IBM Plex Mono`, box-drawing panes `┌─[ PANEL ]─┐`, `[KEY]` keyboard rails |
| Kinetic Exhibition Poster | `poster` | Oversized DIN √2 typography, Cobalt `#0038FF` & Vermilion `#FF4D00` bands |

## Usage

```tsx
import { FormaProvider, SplitFlapBoard, SwissRailwayClock, Button } from "@trungtien-org/forma-ui";
import "@trungtien-org/forma-ui/styles.css";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light">
      <SplitFlapBoard
        columns={18}
        rows={2}
        lines={["■ IC3  ZURICH 14:07", "● SE1  SAIGON 19:30"]}
      />
      <SwissRailwayClock station="ZÜRICH HB" />
      <Button variant="primary" shortcut="⌘K">Execute</Button>
    </FormaProvider>
  );
}
```

See the root [README.md](../../README.md) and live documentation at https://trungtien-org.github.io/forma-ui/.
