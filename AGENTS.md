# Portfolio Agent Rules

Workspace: `/Users/sunilsmacmini/Desktop/porfolio` (React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide, `oxlint`).

## Token & Execution Efficiency
- Locate symbols with targeted search (`rg -n`) before reading; read only the needed line ranges, not whole files.
- Skip broad repo exploration when the target file is clear; edit directly.
- Run `npm run lint && npm run build` once after final edits (0 warnings/errors).

## Project Rules
- **Data**: Put copy/content in `src/data/` (`site.json`, `skills.json`, `experience.json`, `projects.json`), not hardcoded in components.
- **Styling**: Reuse tokens (`ink-*`, `fg`, `muted`, `faint`, `accent`, `cyan`) and classes (`.container-x`, `.section-pad`, `.surface`, `.btn`, `.chip`, `.eyebrow`) in `src/index.css`.
- **Responsive (mobile `<640px`, tablet `640–1023px`, desktop `>=1024px`)**: No horizontal overflow; add `min-w-0` on grid/flex children with `<pre>`, scroll strips, or long labels; keep floating elements within viewport bounds.
- **A11y & Motion**: Use `useReducedMotion()`, preserve ARIA attributes, and support `Escape` to close menus/overlays.
