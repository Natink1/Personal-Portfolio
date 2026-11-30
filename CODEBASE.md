# Personal-Portfolio — Codebase Reference

A single-page personal portfolio for **Natnael Deribe** (Backend Developer, IT Systems Specialist, and Creative Designer based in Addis Ababa, Ethiopia).

---

## 1. Tech Stack & Tooling

- **Framework**: TanStack Start (`@tanstack/react-start`) + TanStack Router (`@tanstack/react-router`) with Nitro (`nitro/vite`) and Cloudflare Vite plugin (`@cloudflare/vite-plugin`)
- **UI & Runtime**: React 19, Vite 7, TypeScript (mixed `.tsx`/`.ts` routing/config and `.jsx`/`.js` components/data, `allowJs: true`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, custom CSS variables (`oklch` color tokens) in `src/styles.css`
- **UI Primitives & Icons**: `shadcn/ui` (Radix UI primitives in `src/components/ui/`, configured via `components.json`), `lucide-react`
- **Package/Build Scripts** (`package.json`):
  - `dev`: `vite dev`
  - `build`: `vite build`
  - `preview`: `vite preview`
  - `lint`: `eslint .`
  - `format`: `prettier --write .`
- **Deployment Configs**:
  - `wrangler.jsonc`: Cloudflare Workers entry (`@tanstack/react-start/server-entry`, `nodejs_compat`)
  - `vercel.json`: SPA fallback rewrite to `/index.html`
- **Path Alias**: `@/*` maps to `./src/*` (`vite.config.ts`, `tsconfig.json`).

---

## 2. Directory Structure

```text
├── components.json          # shadcn/ui configuration (New York style, CSS variables)
├── eslint.config.js         # ESLint flat config
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript config (ES2022, Bundler resolution, @/* alias)
├── vercel.json              # Vercel SPA rewrite
├── vite.config.ts           # TanStack Start + Nitro + React + Tailwind v4 plugins
├── wrangler.jsonc           # Cloudflare Workers config
└── src/
    ├── router.tsx           # TanStack Router setup + DefaultErrorComponent
    ├── routeTree.gen.ts     # Auto-generated TanStack route tree
    ├── styles.css           # Global theme tokens, glassmorphism, 3D skills, timeline & reveal CSS
    ├── assets/              # Portraits (portrait*.png/jpg) & project thumbnails (proj-*.jpg)
    ├── data/
    │   └── projects.js      # Portfolio projects array and filter categories
    ├── hooks/
    │   └── use-mobile.tsx   # Responsive breakpoint hook
    ├── lib/
    │   └── utils.ts         # `cn()` class merging helper (clsx + tailwind-merge)
    ├── routes/
    │   ├── __root.tsx       # Root HTML shell, global SEO/OG meta tags, NotFoundComponent
    │   └── index.tsx        # Main `/` route assembling all portfolio sections
    └── components/
        ├── Navbar.jsx       # Fixed glassmorphic nav, scroll-spy, mobile drawer, ThemeToggle
        ├── Hero.jsx         # Hero section, rotating portrait, status badge, CTAs, role chips
        ├── Experience.jsx   # Experience timeline & education cards + Gold Medal award
        ├── Skills.jsx       # 3D floating skill card clouds (Development & Design)
        ├── GitHubActivity.jsx # Live GitHub contribution graph + animated snake overlay
        ├── Works.jsx        # Filterable project grid + project detail modal
        ├── Contact.jsx      # Contact info cards, social links, client-side contact form
        ├── Footer.jsx       # Copyright footer
        ├── ScrollReveal.jsx # Cursor glow tracker + IntersectionObserver section/item reveals
        ├── ThemeToggle.jsx  # Dark/light theme toggle persisted in localStorage
        ├── About.jsx        # (Unused on `/`) About bio, portrait scanner, stats grid
        ├── Services.jsx     # (Unused on `/`) 3-column services overview
        ├── DesignLab.jsx    # (Unused on `/`) Interactive color palette & design notes card
        └── ui/              # Standard shadcn/ui Radix components
```

---

## 3. Routing & Page Composition

- **`src/routes/__root.tsx`**: Defines `RootShell` (`<html>`, `<HeadContent />`, `<Scripts />`), global `<meta>` / OpenGraph / Twitter tags, `src/styles.css` link, and a `404` `NotFoundComponent`.
- **`src/routes/index.tsx`**: The sole active route (`/`). Renders `<main>` with:
  1. `ScrollReveal` (global cursor glow + scroll-reveal observer)
  2. `Navbar` (`#home`, `#experience`, `#skills`, `#github`, `#works`, `#contact`)
  3. `Hero` (`#home`)
  4. `Experience` (`#experience`)
  5. `Skills` (`#skills`)
  6. `GitHubActivity` (`#github`)
  7. `Works` (`#works`)
  8. `Contact` (`#contact`)
  9. `Footer`

> **Note**: `About.jsx`, `Services.jsx`, and `DesignLab.jsx` exist in `src/components/` but are not currently imported or rendered in `src/routes/index.tsx`.

---

## 4. Component Details

| Component | Key Behavior & Data |
| :--- | :--- |
| `Navbar.jsx` | Fixed header that compacts on scroll (`window.scrollY > 24`). Uses `IntersectionObserver` across section IDs to highlight the active nav link. Includes `ThemeToggle`, "Hire Me" CTA, and a mobile menu toggle. |
| `Hero.jsx` | Two-column layout with rotating portraits (`portrait.png`, `portrait2.png` every 5s), availability badge, `Natnael Deribe` heading, CTAs (`#works`, `#contact`, GitHub), and floating role chips (`LARAVEL_PHP`, `SYS_ADMIN`, `BRAND_MOTION`). |
| `Experience.jsx` | Renders `experience` (Droga Consulting PLC, Droga Pharma PLC, Simbatech Trading PLC, Addis Media Network) and `education` (Addis Ababa University, Tegbareid Polytechnic College) plus the Ethiopia TVET Agency Gold Medal award. Uses dedicated `IntersectionObserver` instances for staggered `.experience-scroll-item` reveals. |
| `Skills.jsx` | Displays two 3D-positioned skill clouds (`devSkills` and `designSkills`, using Devicon & Adobe SVG CDN URLs). Hovering pauses the CSS animation (`animationPlayState`). |
| `GitHubActivity.jsx` | Fetches last-year contributions for `Natink1` from `https://github-contributions-api.jogruber.de/v4/Natink1?y=last`. Renders a 52-week interactive contribution grid with hover/click day inspection and an animated snake trail (`setInterval` at 140ms) over active days. |
| `Works.jsx` | Imports `categories` and `projects` from `src/data/projects.js`. Supports category filtering (`All`, `Backend`, `IT Systems`, `Branding`) and opens a scroll-locked modal (dismissible via backdrop, close button, or `Escape`) for project details. |
| `Contact.jsx` | Displays email (`natink4825@gmail.com`), phone (`+251 924-11-48-25`), location (`Addis Ababa, Ethiopia`), GitHub/LinkedIn links, and a form that shows a temporary `"Message sent ✓"` confirmation state on submit (no backend submission endpoint wired yet). |
| `ScrollReveal.jsx` | Tracks `pointermove` to update `--cursor-x` / `--cursor-y` on a `.cursor-glow` overlay, and adds `.reveal-section` / `.reveal-item` / `.is-visible` classes to `main > section` (excluding `#home` and `#experience`). |
| `ThemeToggle.jsx` | Toggles `.light` class on `document.documentElement` and persists `"light"` / `"dark"` in `localStorage` (`theme` key). Default is dark mode (`:root`). |

---

## 5. Data & Assets

- **`src/data/projects.js`**: Exports `categories` and 10 `projects` (`id`, `title`, `description`, `category`, `tags`, `image`) spanning:
  - **Backend**: EMR Backend, Demand Link App, Activity Tracker Backend, Licence Tracker App, Admin Dashboards for Websites
  - **IT Systems**: CCTV Installation, Datacenter Installation, Biotime Attendance Machine Installation and Configuration
  - **Branding**: Logo and Branding Projects, Social Media Design and Management
- **`src/assets/`**: Local `.jpg`/`.png` images imported directly as ES modules so Vite bundles/hashes them.

---

## 6. Styling & Theming (`src/styles.css`)

- **Theme**: Dark navy default in `:root` with `oklch` color variables (`--background`, `--foreground`, `--primary`, `--accent`, `--glass-bg`, `--shadow-glow`, etc.), overridden by `.light` for light mode.
- **Fonts**: `Space Grotesk` (`--font-display`) and `Inter` (`--font-sans`).
- **Custom Utility Classes**: `.glass`, `.glass-card`, `.gradient-text`, `.gradient-bg-primary`, `.grid-pattern`, `.noise-overlay`, `.glow-on-hover`, `.cursor-glow`, plus dedicated keyframes/layout styles for `.experience-timeline`, `.skill-card-3d`, and `.contribution-grid`.
