# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the dist/ build locally
```

No linter or test suite is configured.

## Architecture

Single-page React 18 app built with Vite. No router — all content is on one scrolling page with anchor links (`#top`, `#about`, `#collection`).

**State lives in `App.jsx`:**
- `useTweaks` (from `src/hooks/useTweaks.js`) owns all design tweaks as a single state object. It mirrors changes via `window.parent.postMessage` for the Claude Design tool integration — don't remove that.
- CSS custom properties (`--wordmark-scale`, `--bg-anim-opacity`, `--gallery-display`) are applied to `document.documentElement` via `useEffect` in `App.jsx` rather than inline styles.
- Carousel index lives in `Collection.jsx` itself; foil palette and autoplay settings are passed down from App as props.

**Key components:**
- `TeeSVG.jsx` — renders SVG t-shirt illustrations. Takes a `uid` prop to namespace gradient/filter IDs so multiple instances on screen (prev/current/next tee in the carousel) don't share conflicting SVG IDs.
- `TweaksPanel.jsx` — a floating dev panel activated by receiving a `__activate_edit_mode` postMessage (used by the Claude Design environment). It is invisible by default and has no keyboard shortcut to open it standalone.
- `Collection.jsx` — carousel with keyboard nav (←/→) and optional autoplay. The `goTo` function uses a 180 ms fade-out before updating the current index to match the CSS `is-changing` transition.

**Static assets (`public/`):**
- `public/fonts/` — Gill Sans (5 weights, .otf), Mitr (4 weights, .ttf), Prompt (5 weights, .ttf). Referenced in CSS as `/fonts/...` absolute paths.
- `public/assets/` — logo SVGs, LINE icon SVG, hero product photo (hero-tshirt.png).

**Styling:**
- Single CSS file at `src/styles/global.css` imported in `main.jsx`. No CSS modules or Tailwind. All design tokens (colors, spacing, motion) are CSS custom properties defined in `:root`.
- The 94/5/1 color rule: `--canvas` (off-white) is 94% of the surface, `--anchor` (navy) is 5%, gold accent (`--gold-foil`) is 1% — used only on the active nav underline, foil-ink tees, and the hero background sweep.
- Thai body copy uses Mitr/Prompt; English display uses Gill Sans. Apply the `.th` class or `lang="th"` to switch font stack.
