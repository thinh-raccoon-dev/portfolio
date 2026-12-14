# Portfolio 60fps Motion Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Elevate the `Thinh.Raccoon.Dev` portfolio to MotionSites-grade 60fps motion craft—adding a session-once signature curtain intro, GPU-only Spatial Studio Hero, scroll-velocity kinetic marquee, 3D perspective Flagship deck, pointer-tracking spotlight borders, contextual spring cursor pill, and magnetic sheen CTAs—while preserving Nocturnal Raccoon Dark/Light parity, WCAG 2.2 AA contrast, VI/EN support, and zero new heavy dependencies.

**Architecture:** Extend the existing React 19 + TypeScript + Tailwind CSS 4 + GSAP ScrollTrigger + Motion + Lenis stack with CSS Houdini `@property` animations and 5 focused zero-re-render motion primitives (`SignatureCurtain`, `StudioAtmosphere`, `SpotlightCard`, `MagneticButton`, `KineticMarquee`, plus `CountUpNumber`). All pointer and scroll physics use `useMotionValue`/`useSpring` or direct CSS custom property writes (`--spot-x`, `--spot-y`) so zero React re-renders occur per frame.

**Tech Stack:** React 19, TypeScript (strict), Tailwind CSS 4, GSAP 3 + ScrollTrigger, Motion (`motion/react`), Lenis, Vitest + Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-60fps-motion-upgrade-design.md`

## Global Constraints

- **Zero new dependencies:** `package.json` dependencies stay unchanged (`gsap`, `lenis`, `lucide-react`, `motion`, `react`, `react-dom`).
- **WCAG 2.2 AA Light Mode tokens untouched:** `--accent-primary: #A64400`, `--accent-primary-ink: #FFFFFF`, `--accent-live: #046C4E`, `--bg-base: #F6F2E9`, `--bg-elevated: #ECE6D9` in `[data-theme="light"]` must stay intact (`src/lib/theme-contrast.test.ts`).
- **GPU-composited only:** Animate exclusively `transform`, `opacity`, `clip-path`, and CSS `@property` custom properties—never layout-triggering properties in per-frame loops.
- **Reduced motion & coarse pointer:** Every continuous or pointer-reactive effect disables cleanly under `prefers-reduced-motion: reduce` (zero continuous `requestAnimationFrame` loops) and `(pointer: coarse)` touch viewports.
- **Preserved contracts:** Exact 10 live projects (`4` Flagship + `6` More), exact contact channels, exact VI/EN translation parity, `data-lenis-prevent` + focus trap on `ProjectModal`, and all 23 existing tests must remain green.

## Review Focus

1. **Restricted `sessionStorage` (Safari private / iframe sandbox):** Accessing `window.sessionStorage` can throw `SecurityError`; `SignatureCurtain` must catch errors and dismiss safely instead of crashing render.
2. **Outside-positioned timeline dots inside `SpotlightCard`:** Putting `overflow-hidden` on `SpotlightCard`'s outer container clips `AboutJourney`'s `-left-[35px]` milestone markers; spotlight overlays must clip inside an inner `overflow-hidden rounded-[inherit]` layer.
3. **Zero `requestAnimationFrame` under `prefers-reduced-motion`:** `KineticMarquee` and `CountUpNumber` must not schedule `requestAnimationFrame` when reduced motion is enabled (or while `KineticMarquee` is offscreen).
4. **GSAP scrub vs CSS `transition-transform` conflict & sticky `perspective` break:** Flagship screenshot parallax must animate a wrapper distinct from the hover-zoom `<img>`, and 3D depth must use per-card `transformPerspective: 1400` in GSAP rather than ancestor `perspective`.
5. **Accessible text duplication in 3-layer kinetic headline:** The blurred optical bloom duplicate layer must have `aria-hidden="true"` so screen readers and DOM `getByRole('heading')` / text queries read the headline cleanly once.

---

### Task 1: CSS Houdini Motion Tokens & Color Utilities

**Files:**
- Create: `src/lib/color.ts`
- Create: `src/lib/color.test.ts`
- Modify: `src/index.css`

**Interfaces:**
- Produces: `hexToRgbCsv(hex: string): string` (e.g. `'#FF9640' -> '255, 150, 64'`, `'#abc' -> '170, 187, 204'`, invalid input fallback `'255, 150, 64'`).
- Produces CSS utilities in `src/index.css`: `.ms-sheen-btn`, `.ms-gradient-ring`, `.mask-fade-x`, `.studio-grain`, `.studio-grid`, `.kinetic-bloom-base`, `.kinetic-bloom-glow`, `.spotlight-surface`, `.spotlight-border`.

- [ ] **Step 1: Write failing unit tests in `src/lib/color.test.ts`**
  Assert `hexToRgbCsv` converts 6-digit hex, 3-digit shorthand hex, strips `#` / whitespace, and falls back to `'255, 150, 64'` on malformed input.
- [ ] **Step 2: Run `npx vitest run src/lib/color.test.ts` — verify FAIL**
- [ ] **Step 3: Implement `hexToRgbCsv` in `src/lib/color.ts` and add Houdini `@property` tokens + MotionSites-inspired CSS utility classes to `src/index.css`** (preserving exact `[data-theme="light"]` tokens and reduced-motion freeze rules).
- [ ] **Step 4: Run `npx vitest run src/lib/color.test.ts src/lib/theme-contrast.test.ts` — verify PASS**
- [ ] **Step 5: Commit `feat: add Houdini motion tokens and RGB spotlight helpers`**

---

### Task 2: Reusable Tactile Primitives & Signature Curtain

**Files:**
- Create: `src/components/ui/SpotlightCard.tsx`
- Create: `src/components/ui/MagneticButton.tsx`
- Create: `src/components/ui/CountUpNumber.tsx`
- Create: `src/components/ui/SignatureCurtain.tsx`
- Create: `src/components/MotionPrimitives.test.tsx`

**Interfaces:**
- Consumes: `useTheme`, `useReducedMotionPref`, `useCoarsePointer`, `RaccoonMascot`, `PROFILE`, CSS utilities from Task 1.
- Produces:
  - `SpotlightCard({ as?: 'div' | 'article' | 'li', accentRgb?: string, className?: string, children, ...rest })` — inner `overflow-hidden rounded-[inherit]` overlay layer; outer element stays overflow-safe; writes `--spot-x`/`--spot-y` directly via DOM style.
  - `MagneticButton({ strength?: number, className?: string, children })` — spring magnetic offset capped at `±7px / ±5px` on desktop fine pointer only.
  - `CountUpNumber({ value: number, active?: boolean, durationMs?: number, className?: string })` — zero rAF when `reducedMotion === true`; smooth expo count-up once when `active` is true.
  - `SignatureCurtain({ onRevealStart?: () => void })` — sessionStorage key `'raccoon-curtain-seen'`, safe `try/catch`, instant `null` when `reducedMotion` or already seen, click/`Escape` dismisses immediately, ~820ms reveal trigger + smooth upward curtain lift.

- [ ] **Step 1: Write failing tests in `src/components/MotionPrimitives.test.tsx`**
  Cover: (a) `SignatureCurtain` shows once and dismisses on Escape + sets `sessionStorage`, (b) skips on repeat session visit, (c) skips under `prefers-reduced-motion`, (d) survives throwing `sessionStorage`, (e) `SpotlightCard` renders children without forcing `overflow-hidden` on outer container and sets `--spot-x`/`--spot-y` on pointermove, (f) `CountUpNumber` renders final number with zero rAF under reduced motion, (g) `MagneticButton` preserves interactive child focus/click.
- [ ] **Step 2: Run `npx vitest run src/components/MotionPrimitives.test.tsx` — verify FAIL**
- [ ] **Step 3: Implement `SpotlightCard.tsx`, `MagneticButton.tsx`, `CountUpNumber.tsx`, and `SignatureCurtain.tsx`**
- [ ] **Step 4: Run `npx vitest run src/components/MotionPrimitives.test.tsx` — verify PASS**
- [ ] **Step 5: Commit `feat: add tactile spotlight, magnetic button, count-up, and signature curtain primitives`**

---

### Task 3: Hero Spatial Studio Stage, Kinetic Marquee & App Shell Wiring

**Files:**
- Create: `src/components/mascot/StudioAtmosphere.tsx`
- Create: `src/components/sections/KineticMarquee.tsx`
- Remove: `src/components/mascot/NocturnalCanvas.tsx`
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/HeroAndShell.test.tsx`

**Interfaces:**
- Consumes: `SignatureCurtain`, `MagneticButton`, `CountUpNumber` (Task 2), CSS classes (Task 1), `PROJECTS`, `PROFILE`.
- Produces:
  - `Hero({ introReady?: boolean })` (default `true`) using `StudioAtmosphere`, `.ms-gradient-ring` badge, 3-layer optical-bloom `headlineLine3` (`aria-hidden="true"` on bloom clone), `MagneticButton` + `.ms-sheen-btn` CTAs, zero-re-render `useMotionValue`/`useSpring` multi-layer 3D parallax portrait + floating Raccoon Seal, `CountUpNumber` for `{PROJECTS.length}`.
  - `KineticMarquee()` with isolated active-only `MarqueeRunner` child mounted ONLY when `!reducedMotion && isVisible` (zero rAF under reduced-motion or offscreen), scroll-velocity acceleration + direction flip + hover slowdown + `.mask-fade-x`.
  - `App.tsx` renders `<SignatureCurtain onRevealStart={() => setIntroReady(true)} />`, passes `introReady` to `<Hero />`, and mounts `<KineticMarquee />` between `<Hero />` and `<AboutJourney />`.

- [ ] **Step 1: Add failing assertions in `src/components/HeroAndShell.test.tsx`**
  Assert: `StudioAtmosphere` renders (`data-testid="studio-atmosphere"`), `KineticMarquee` renders verified stack items with zero `requestAnimationFrame` under `prefers-reduced-motion`, and 3-layer kinetic headline preserves single accessible heading text.
- [ ] **Step 2: Run `npx vitest run src/components/HeroAndShell.test.tsx` — verify FAIL**
- [ ] **Step 3: Implement `StudioAtmosphere.tsx`, `KineticMarquee.tsx`, upgrade `Hero.tsx`, wire `App.tsx`, and remove obsolete `NocturnalCanvas.tsx`**
- [ ] **Step 4: Run `npx vitest run src/components/HeroAndShell.test.tsx src/components/MotionPrimitives.test.tsx` — verify PASS**
- [ ] **Step 5: Commit `feat: upgrade Hero to Spatial Studio Stage and add scroll-velocity KineticMarquee`**

---

### Task 4: Projects Showcase 3D Perspective Depth Deck & Living Preview

**Files:**
- Modify: `src/components/sections/ProjectsShowcase.tsx`
- Modify: `src/components/ui/ProjectModal.tsx`
- Modify: `src/components/ProjectsShowcase.test.tsx`

**Interfaces:**
- Consumes: `SpotlightCard` (Task 2), `hexToRgbCsv` (Task 1), `PROJECTS`, `filterIndexProjects`.
- Produces:
  - Tier 1 Flagship deck: per-card GSAP `transformPerspective: 1400`, `rotateX: -3.5`, `scale: 0.92`, `y: -14`, `opacity: 0.64`; `SpotlightCard` with dynamic `hexToRgbCsv(project.accentHex)` + ambient top glow; separated wrapper scroll-scrubbed `yPercent` parallax on Flagship screenshots; spring-following contextual cursor pill (`Inspect` / `Xem chi tiết`) inside each Flagship screenshot stage on fine-pointer desktop (native cursor preserved).
  - Tier 2 Index: `.mask-fade-x` edge-faded horizontal filter tabs on small screens; velocity-tilting floating preview card (`previewRotate` spring) with crossfade image transition and project accent top bar.
  - `ProjectModal`: tactile spring open, subtle image clip-path reveal, staggered technical highlights, preserving `data-lenis-prevent`, Tab trap, Escape dismiss.

- [ ] **Step 1: Add/verify assertions in `src/components/ProjectsShowcase.test.tsx`**
  Ensure Flagship deck remains strictly 4 cards, contextual preview stage renders cleanly without breaking button/link semantics, and `ProjectModal` focus trap + `data-lenis-prevent` remain intact.
- [ ] **Step 2: Upgrade `ProjectsShowcase.tsx` and `ProjectModal.tsx`**
- [ ] **Step 3: Run `npx vitest run src/components/ProjectsShowcase.test.tsx` — verify PASS**
- [ ] **Step 4: Commit `feat: elevate ProjectsShowcase to 3D depth deck and velocity-tilted live preview`**

---

### Task 5: Global Tactile Polish Across Navbar, About, Skills, Services, Contact & Footer

**Files:**
- Modify: `src/components/layout/Navbar.tsx`
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/components/sections/AboutJourney.tsx`
- Modify: `src/components/sections/SkillsWorkbench.tsx`
- Modify: `src/components/sections/ServicesWorkflow.tsx`
- Modify: `src/components/sections/ContactLaunchpad.tsx`

**Interfaces:**
- Consumes: `SpotlightCard`, `MagneticButton` (Task 2), `.ms-sheen-btn` (Task 1).
- Produces:
  - `Navbar`: `motion.span` `layoutId="nav-active-pill"` spring pill + `backdrop-blur-xl`.
  - `AboutJourney`: `SpotlightCard` on story, certifications, and 4 milestone `<li>` cards (preserving unclipped `-left-[35px]` timeline dots & `data-testid="journey-svg-spine"`) + staggered scroll-triggered reveals.
  - `SkillsWorkbench`: `SpotlightCard` on 4 skill pillars + GPU `whileInView` reveals.
  - `ServicesWorkflow`: `SpotlightCard` on 3 offering cards & 4-step workflow container + `.ms-sheen-btn` on booking CTAs.
  - `ContactLaunchpad` & `Footer`: `SpotlightCard` on 7 contact channel cards, `layoutId="contact-intent-pill"` on intent buttons, `MagneticButton` + `.ms-sheen-btn` on primary Gmail CTA and Footer Back-to-Top button.

- [ ] **Step 1: Implement global tactile upgrades across all 6 components**
- [ ] **Step 2: Run full test suite `npm run typecheck && npm test` — verify all 8 test files pass**
- [ ] **Step 3: Commit `feat: apply SpotlightCard, spring Navbar pill, and magnetic sheen CTAs sitewide`**

---

### Task 6: Whole-Branch Verification, Code Review & Local Dev Server QA

**Files:**
- Verify: entire working tree, `dist/` bundle, live `http://localhost:5173`.

- [ ] **Step 1: Run `npm run typecheck`, `npm test`, and `npm run build`**
  Expected: 0 TS errors, all tests PASS, lean `dist/` JS bundle with zero new heavy dependencies.
- [ ] **Step 2: Dispatch `code-reviewer` subagent across the upgrade commit range** and fix any critical/major issues found.
- [ ] **Step 3: Start local Vite dev server (`npm run dev -- --port 5173`, `IsDaemon: true`)**
- [ ] **Step 4: Open and visually verify `http://localhost:5173` via the `browser` subagent** across desktop (`1440×900`, Dark & Light, VI & EN, Curtain intro, Hero bloom/parallax, Marquee, Flagship 3D deck, Tier 2 preview, Modal) and mobile (`390×844`) with 0 console errors & 0 failed requests.
- [ ] **Step 5: Hand live local URL (`http://localhost:5173`) to the user for hands-on testing** (hold Cloudflare deployment until user approves after local QA).
