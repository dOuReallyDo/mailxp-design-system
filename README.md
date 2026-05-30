# @mailxp/design-system

Shared design system for all **mailittlexp.org** projects (PDV Footprint, CBMKT, Network Coverage, VTOP/HVC, Dealer Support, Bollette Luce).

## Install

```bash
npm install @mailxp/design-system
```

## Usage

### CSS — Import the design system stylesheet

```html
<link rel="stylesheet" href="node_modules/@mailxp/design-system/dist/mailxp.css">
```

Or in a bundler:

```js
import "@mailxp/design-system/src/mailxp.css";
```

### Theme Toggle (Dark ↔ Light)

Dark mode is the **default**. To switch to light mode, add `data-theme="light"` to the `<html>` tag:

```js
// Switch to light
document.documentElement.setAttribute("data-theme", "light");
// Switch back to dark
document.documentElement.removeAttribute("data-theme");
```

### TypeScript — Use the theme object in React/JS

```ts
import { theme } from "@mailxp/design-system";

const accentColor = theme.colors.accent; // "#3b82f6"
const operatorTim = theme.operators.tim; // "#004990"
const mobileA = theme.categories.mobile.a; // "#ff6900"
```

### React example with CSS variables + theme object

```tsx
import { theme } from "@mailxp/design-system";
import "@mailxp/design-system/src/mailxp.css";

function KPINetwork({ label, value }) {
  return (
    <div className="mx-kpi">
      <div className="mx-kpi-label">{label}</div>
      <div className="mx-kpi-value">{value}</div>
    </div>
  );
}
```

## Available Component Classes

| Class | Description |
|-------|-------------|
| `mx-card` | Basic card with surface bg + border |
| `mx-card-compact` | Card with reduced padding |
| `mx-card-glass` | Glassmorphic card (dark theme) |
| `mx-card-cat` | Card with left border colored by `--cat-a` |
| `mx-btn` | Base button |
| `mx-btn-primary` | Accent-colored button |
| `mx-btn-outline` | Outlined button |
| `mx-btn-success` | Green button |
| `mx-btn-warning` | Amber button |
| `mx-btn-danger` | Red button |
| `mx-btn-brand` | WindTre orange button |
| `mx-btn-ghost` | Transparent outlined button |
| `mx-header` | Top header bar |
| `mx-sidebar` | Left sidebar (absolute positioning) |
| `mx-table` | Data table |
| `mx-chip` | Inline stat chip |
| `mx-kpi` | KPI card |
| `mx-kpi-elevated` | KPI with gradient |
| `mx-kpi-insight` | KPI with accent left border |
| `mx-tabs` / `mx-tab` | Tab navigation bar |
| `mx-input` / `mx-input-lg` | Text input |
| `mx-select` / `mx-select-lg` | Select dropdown |
| `mx-filter-group` | Filter section with labels |
| `mx-modal-overlay` / `mx-modal` | Modal dialog |
| `mx-popup` | Leaflet popup overrides wrapper |
| `mx-confidence` | Confidence bar with color coding |
| `mx-pill-toggle` | Period/option toggle pills |

## Layout Utilities

| Class | Description |
|-------|-------------|
| `mx-wrap` | Centered wrapper (max-width 1280px) |
| `mx-grid-2` | 2-column grid |
| `mx-grid-3` | 3-column grid |
| `mx-grid-4` | 4-column grid |
| `mx-flex` | Flex row with centered items |
| `mx-flex-col` | Flex column |
| `mx-flex-between` | Space-between flex row |
| `mx-gap-1` … `mx-gap-4` | Gap utilities (4px, 8px, 12px, 16px) |

## Animation Utilities

| Class | Description |
|-------|-------------|
| `mx-fade-in` | Fade in (200ms) |
| `mx-slide-up` | Slide up with fade (300ms) |
| `mx-fade-in-d1` … `d3` | Staggered fade-in delays |
| `mx-slide-up-d1` … `d3` | Staggered slide-up delays |

## Category Color Scoping

Apply a category class to any container to scope `--cat-a`, `--cat-b`, `--cat-bg`, `--cat-soft`:

```html
<div class="cat-mobile mx-card-cat">
  <!-- --cat-a is #ff6900, left border is orange -->
  <h3>Mobile Offers</h3>
</div>

<div class="cat-energia mx-card-cat">
  <!-- --cat-a is #00775a, left border is green -->
  <h3>Energy Offers</h3>
</div>
```

Available: `cat-mobile`, `cat-fissa`, `cat-energia`, `cat-assicurazioni`, `cat-smartphone`

## Operator Colors

Available as CSS custom properties (`--op-tim`, `--op-vodafone`, etc.) and in the JS theme object (`theme.operators.tim`):

| Operator | CSS Variable | Value |
|----------|-------------|-------|
| TIM | `--op-tim` | `#004990` |
| Vodafone | `--op-vodafone` | `#e60000` |
| WindTre | `--op-windtre` | `#ff6b00` |
| iliad | `--op-iliad` | `#e71d36` |
| Fastweb | `--op-fastweb` | `#c8102e` |

## Token Reference (CSS Variables)

All tokens are set on `:root` (dark default) and overridden with `[data-theme="light"]`:

- `--bg`, `--surface`, `--border`, `--border-subtle`
- `--text-primary`, `--text-secondary`, `--text-muted`, `--text-subtle`, `--text-dim`
- `--accent`, `--accent-hover`, `--accent-subtle`
- `--success`, `--success-hover`, `--warning`, `--warning-alt`, `--danger`
- `--accent-brand`, `--accent-blue`
- `--brand-orange`, `--brand-red`, `--brand-yellow`, `--brand-blue`
- `--font-xs` … `--font-3xl`, `--font-family`, `--line-height`
- `--space-1` … `--space-6`
- `--radius-sm` … `--radius-full`
- `--shadow-sm`, `--shadow-md`, `--shadow-lg`
- `--transition-fast`, `--transition-base`

## Building

```bash
npm run build
```

This compiles TypeScript to JavaScript in `dist/` with type declarations.