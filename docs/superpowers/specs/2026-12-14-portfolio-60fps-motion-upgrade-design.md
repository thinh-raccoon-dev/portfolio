# Portfolio 60fps Motion Upgrade — Design Spec

**Date:** 2026-12-14  
**Project:** `Thinh.Raccoon.Dev` Personal Portfolio (`c:\Users\kokes\OneDrive\Desktop\Portfolio`)  
**Live Target:** `https://portfolio.thinh-raccoon.workers.dev`  
**Reference Inspiration:** `https://motionsites.ai/` (computational restraint on the page shell, GPU-composited 60fps motion craft, Houdini `@property` optical-bloom typography, specular sheen chrome, spatial depth)

---

## 1. Intent & Why

The current portfolio has strong engineering fundamentals (React 19, TypeScript, Tailwind CSS 4, GSAP ScrollTrigger, Motion, Lenis, WCAG 2.2 AA Dark/Light parity, VI/EN bilingual support, 10 live deployed projects, 2 ATS CV PDFs, and 23 passing automated tests), but visually it reads as safe and flat: a 2018-style drifting-dots hero canvas, static flat cards across sections, and minimal depth choreography.

This upgrade elevates the entire portfolio to **MotionSites-grade 60fps motion craft** so freelance clients and technical recruiters immediately experience senior-level frontend polish within the first second—without sacrificing load speed, accessibility, contrast, mobile responsiveness, or the signature **Nocturnal Raccoon** brand.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Signature Opening Moment:** Deliver a crisp ~0.9s `Thinh.Raccoon.Dev` signature curtain intro once per session (`sessionStorage`) that flows directly into a choreographed Hero reveal.
- **Spatial Studio Hero (GPU-Only):** Replace the old `NocturnalCanvas` particle mesh with an ambient aurora lightfield, subtle architectural perspective grid, analog film grain, 3-layer Houdini `@property` optical-bloom headline, magnetic specular-sheen CTAs, multi-layer 3D parallax portrait, and animated stat counter (`0 → 10`).
- **3D Perspective Projects Showcase:** Elevate the 4 Flagship cards into a true 3D perspective recession deck with scroll-scrubbed internal screenshot parallax, project-accent ambient glow, pointer-tracking spotlight borders, and a spring-following contextual cursor pill (`Inspect ↗` / `Xem chi tiết ↗`), while upgrading the 10-project index with edge-faded filter tabs and velocity-tilting floating preview cards.
- **Cohesive Whole-Page Tactile Rhythm:** Add a scroll-velocity-reactive kinetic tech marquee, pointer-tracking border spotlight cards across all sections, a `layoutId` spring-gliding active pill in Navbar, magnetic primary CTAs, and staggered GPU-only scroll reveals.
- **Rock-Steady 60fps & Zero New Heavy Dependencies:** Achieve every effect with existing packages (`react`, `gsap`, `motion`, `lenis`, `tailwindcss`) plus native CSS Houdini `@property`, keeping the production JS gzip bundle lean (~135–145 KB).

### Non-Goals
- No rewrite of copy, personal data, project inventory (stays at the exact 10 verified live projects), CV PDFs, or contact channels.
- No WebGL / Three.js runtime canvas added to the portfolio shell itself (keeps battery/GPU load low and avoids mid-range laptop frame drops).
- No replacement of the native OS cursor (preserves usability and pointer precision for recruiters).
- No backend services or external media dependencies (film grain uses an inline SVG data URI).

### Anti-Goals (What Would Make This a Failure)
- Dropping frames (<60fps) on mid-range laptops or mobile devices due to per-frame React re-renders, animating layout properties (`width`/`height`/`top`/`left`), or continuous idle `requestAnimationFrame` loops.
- Breaking Light Mode WCAG 2.2 AA contrast (`>= 4.5:1` checked by `src/lib/theme-contrast.test.ts`).
- Blocking first-paint DOM, screen readers, or automated tests behind an unskippable preloader.
- Ignoring `prefers-reduced-motion: reduce` (must stay 100% static/instant with zero continuous `requestAnimationFrame` calls, matching `HeroAndShell.test.tsx`).
- Breaking mobile touch scrolling with hover/tilt/spotlight handlers on `(pointer: coarse)` devices.

---

## 3. Approaches Considered

1. **Selected — Pure GPU-Composited Stack Extension (CSS Houdini `@property` + Existing GSAP ScrollTrigger + Motion + Lenis):**
   - *How:* Build 4 small reusable motion primitives (`SignatureCurtain`, `StudioAtmosphere`, `SpotlightCard`, `MagneticButton`, `KineticMarquee`) on top of the existing dependencies, using `useMotionValue`/`useSpring` and direct CSS variable mutation (`--spot-x`, `--spot-y`) so pointer and scroll effects never trigger React re-renders.
   - *Trade-offs:* Zero bundle bloat, guaranteed 60fps across desktop & mobile, seamless Dark/Light parity, minimal maintenance risk. Trades away real-time 3D WebGL meshes in the Hero (already proven separately in the live `Solène` Flagship project).
2. **Rejected — WebGL / Three.js Shader Hero + Horizontal Scroll-Hijacked Projects:**
   - *Trade-offs:* High visual novelty on strong GPUs, but adds ~150 KB+ gzip (`three`), requires WebGL context loss handling and mobile fallbacks, and horizontal scroll-hijacking increases scroll fatigue for recruiters quickly scanning 10 projects.
3. **Rejected — Adding `animejs@5` + Full Custom Magnetic Cursor + Masonry Wall:**
   - *Trade-offs:* Introduces a 3rd JS animation runtime alongside GSAP and Motion (overlapping responsibilities), custom cursors can feel laggy to desktop users, and replacing the compact 10-row index with a masonry wall doubles vertical page length.

**User-Approved Decisions (from `/grill-me`):**
- Preserve **Nocturnal Raccoon** identity (Dark Charcoal/Amber + Light Cream WCAG 2.2 AA + Studio Portrait + Raccoon SVG mascot).
- Hero centerpiece: **Spatial Studio Stage (GPU-only)**.
- Projects showcase: **3D Perspective Depth Deck + Living Preview Stage** (keep 4 Flagship + 10-project index structure).
- Global tactile physics: **Tactile Spotlight + Contextual Cursor Pill (preserve native cursor)** + Navbar spring pill + Magnetic CTAs + Scroll-velocity Kinetic Marquee.
- Opening & stack: **Session-once `Thinh.Raccoon.Dev` Curtain Intro (~0.9s)** + **existing lightweight stack** (0 new heavy dependencies).

---

## 4. Detailed Architecture & Component Design

### 4.1 CSS Houdini & Motion Token Layer (`src/index.css`)
- Register Houdini custom properties with `@property`:
  - `--grad-x`, `--grad-y` (`<percentage>`, initial `0%` / `50%`) for 3-layer kinetic aurora headline gradient shift (`@keyframes kineticGradientShift`, 6s ease-in-out infinite).
  - `--aurora-angle` (`<angle>`, initial `0deg`) for ambient Hero lightfield rotation (`@keyframes auroraOrbit`, 18s linear infinite).
- Provide clean non-Houdini fallback gradient values so Safari/older browsers still render crisp static gradients without visual breakage.
- Add `.ms-sheen-btn` utility class: diagonal specular sheen (`::after` pseudo-element using `transform: translateX(-140%) skewX(-20deg)` → `translateX(240%) skewX(-20deg)` on hover, `0.65s cubic-bezier(0.22, 1, 0.36, 1)`) + subtle top specular edge highlight (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.28)`).
- Add `.ms-gradient-ring` utility class using `mask-composite: exclude` (`-webkit-mask-composite: xor`) for the 1px animated amber/navy border ring on the Hero availability badge.
- Add `.mask-fade-x` utility class (`mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)`) for the Kinetic Marquee and horizontal filter rails.
- Add `.studio-grain` utility class using an inline SVG `feTurbulence` data URI (`opacity: 0.035` in dark mode, `0.022` in light mode, `pointer-events-none`).
- **Strict Token Preservation:** Do NOT alter the 5 WCAG 2.2 AA contrast hex values checked in `src/lib/theme-contrast.test.ts` (`--accent-primary: #A64400`, `--accent-primary-ink: #FFFFFF`, `--accent-live: #046C4E`, `--bg-base: #F6F2E9`, `--bg-elevated: #ECE6D9`).
- **Reduced Motion Rule:** Ensure `@media (prefers-reduced-motion: reduce)` freezes `@keyframes` and hides bloom/sheen animations cleanly.

### 4.2 Signature Curtain Intro (`src/components/ui/SignatureCurtain.tsx`)
- **Session & Accessibility Contract:**
  - Storage key: `'raccoon-curtain-seen'` in `window.sessionStorage` (wrapped in `try/catch` for restricted privacy environments).
  - If `reducedMotion === true` OR `sessionStorage.getItem('raccoon-curtain-seen') === '1'`, render `null` immediately and treat `curtainDone = true` from initial render.
  - Note for automated tests: in `App.tsx`, `PortfolioShell` mounts `SignatureCurtain`, while individual section tests (`HeroAndShell.test.tsx`, etc.) render `<Hero />` directly with default `introReady = true`, so existing component tests are unaffected. New tests verify `SignatureCurtain` directly.
- **Visual & Timing Choreography (~0.9s total before lift):**
  - Full-viewport fixed overlay (`fixed inset-0 z-[60] bg-[var(--bg-base)]`) rendered *above* an already-mounted `<main>` (never blocks DOM mount or SEO).
  - Center stage: crisp `RaccoonMascot` emblem + display wordmark `Thinh.Raccoon.Dev` revealing via masked upward slide (`0ms → 350ms`) + thin amber hairline bar scaling `scaleX: 0 → 1` (`120ms → 780ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
  - At `~820ms`: curtain lifts upward (`y: '0%' → '-100%'`, `0.45s cubic-bezier(0.76, 0, 0.24, 1)`), simultaneously calling `onRevealStart()` so Hero entrance animations begin seamlessly as the curtain clears!
  - At `~1270ms` (or immediately on click / `Escape` key): marks `sessionStorage.setItem('raccoon-curtain-seen', '1')` and unmounts overlay cleanly so zero DOM overhead remains.
  - Respects both Dark (`#0B0E14` + `#FF9640` hairline) and Light (`#F6F2E9` + `#A64400` hairline) themes via CSS variables.

### 4.3 Reusable Tactile Primitives (`src/components/ui/`)
1. **`SpotlightCard.tsx`:**
   - Polymorphic/container wrapper (`div` / `article` / `li`) accepting `className`, `accentRgb` (optional override, defaults to theme amber RGB `'255, 150, 64'` dark / `'166, 68, 0'` light), and `children`.
   - On `onPointerMove` (fine pointer + `!reducedMotion` only): calculates `clientX - rect.left` and `clientY - rect.top`, writes `--spot-x` and `--spot-y` directly to `ref.current.style` (zero React state updates!).
   - Renders two pointer-events-none GPU overlay layers (`opacity: 0 → 1` on hover via CSS transition `240ms`):
     - Subtle inner surface spotlight (`radial-gradient(420px circle at var(--spot-x) var(--spot-y), rgba(var(--spot-rgb), 0.09), transparent 65%)`).
     - Crisp border illumination ring (`1px` masked edge glow at `260px` radius).
2. **`MagneticButton.tsx`:**
   - Wraps primary anchor/button CTAs without breaking native `<a href>` / `<button>` semantics (applies magnetic spring offset to an outer `motion.span` or directly wraps interactive element using `useMotionValue` + `useSpring({ stiffness: 260, damping: 18, mass: 0.4 })`).
   - Pull capped at `±7px` X / `±5px` Y on desktop fine pointers only (`!reducedMotion && !coarsePointer`); springs cleanly back to `(0, 0)` on `onPointerLeave`.
3. **`CountUpNumber.tsx`:**
   - Smooth 60fps number roll (`0 → value`, duration `700ms`, easeOutExpo) triggered via `requestAnimationFrame` only once when visible + `introReady === true` (renders final `value` immediately if `reducedMotion === true` or if already completed; cleans up rAF on unmount).

### 4.4 Hero — Spatial Studio Stage (`src/components/sections/Hero.tsx` + `src/components/mascot/StudioAtmosphere.tsx`)
- **Replace `NocturnalCanvas` with `StudioAtmosphere`:**
  - Pure CSS GPU-composited backdrop (0 continuous `requestAnimationFrame` loops!):
    - Subtle architectural dot/line grid with radial edge fade (`mask-image: radial-gradient(ellipse 75% 65% at 50% 40%, #000 35%, transparent 100%)`).
    - Dual overlapping ambient aurora gradients (`--accent-primary` amber + `--accent-navy` nocturnal blue) drifting slowly via CSS Houdini `@keyframes`.
    - Optional gentle pointer-reactive ambient wash updated exclusively on `pointermove` via CSS variables on the container (no idle loop; disabled on coarse pointers and `prefers-reduced-motion`).
    - Subtle `.studio-grain` overlay.
  - Note: Keep `NocturnalCanvas.tsx` removed or replaced cleanly (verify no remaining imports or tests depend on `NocturnalCanvas` — confirmed `HeroAndShell.test.tsx` tests `requestAnimationFrame` not being called under `prefers-reduced-motion`, which `StudioAtmosphere` satisfies even more strongly!).
- **Availability Badge:** Upgraded with `.ms-gradient-ring` animated 1px border ring.
- **Kinetic 3-Layer Headline:**
  - Lines 1 & 2 (`headlineLine1`, `headlineLine2`): crisp masked slide-up reveal (`y: '110%' → '0%'`).
  - Line 3 (`headlineLine3`: `"web thật sáng tạo."` / `"creative web product."`): wrapped in **3-layer MotionSites optical-bloom text**:
    - Base `<span>` with Houdini `@property` animated gradient (`background-clip: text`, `color: transparent`; Dark: `#FF9640 → #FFE4B5 → #FF7A29`; Light: `#A64400 → #183059 → #C2590A` for strong readability on `#F6F2E9`).
    - Duplicate `aria-hidden="true"` optical bloom `<span>` behind it (`blur-[12px]`, `mix-blend-screen`, `opacity-50` in Dark mode; hidden/subtle `opacity-15` in Light mode so light backgrounds stay crisp).
    - Keeps single accessible text content for screen readers and DOM queries!
- **CTAs:**
  - Primary (`ctaPrimary`): wrapped in `MagneticButton` + `.ms-sheen-btn` diagonal specular highlight sweep.
  - Secondary (`ctaSecondary`) & CV (`ctaCv`): wrapped in `MagneticButton` with crisp border sheen hover.
- **Multi-Layer 3D Parallax Raccoon Portrait:**
  - Replace `useState` tilt in `Hero.tsx` with `useMotionValue` + `useSpring` (`stiffness: 210, damping: 22`) so pointer tilt causes **zero React re-renders**.
  - Drive 3 independent depth layers from the same spring values:
    - Portrait frame: `rotateX` (±8°), `rotateY` (±10°), moving amber specular rim light via CSS vars (`--spot-x`, `--spot-y`).
    - Bottom caption glass card: subtle parallax shift (`x: ±6px`, `y: ±4px`) creating foreground depth.
    - Top-right `RaccoonMascot` Studio Seal: pronounced opposite parallax float (`x: ±12px`, `y: ±9px`) + ambient ring pulse on hover.
- **Proof Bar:** Uses `CountUpNumber` for `{PROJECTS.length}` (`0 → 10`) synced with `introReady`.

### 4.5 Kinetic Scroll-Velocity Tech Marquee (`src/components/sections/KineticMarquee.tsx`)
- Positioned cleanly between `<Hero />` and `<AboutJourney />`.
- Full-bleed subtle horizontal ribbon (`border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 py-3.5`) with `.mask-fade-x` soft edge fades on left/right.
- Content: verified production stack items (`React 19`, `TypeScript`, `Three.js WebGL`, `GSAP 60fps`, `Motion`, `Tailwind CSS 4`, `Node.js & Express 5`, `MongoDB`, `Next.js`, `Cloudflare Workers`) separated by subtle amber diamond dots.
- **60fps Velocity Engine:**
  - Powered by `motion/react` `useScroll` + `useVelocity` + `useSpring` + `useMotionValue` + `useAnimationFrame`, updating a single `translate3d(x%, 0, 0)` on the duplicated flex track (zero React state updates per frame).
  - Base speed ~`28px/s`, accelerates smoothly proportionally to scroll velocity (`clamp` max multiplier `4.5×` so fast flicks feel energetic without becoming unreadable), smoothly reverses direction when scrolling upward, slows to `0.3×` when hovered.
  - **Guardrails:** Uses `IntersectionObserver` to skip frame updates while scrolled out of viewport; completely disables `useAnimationFrame` when `reducedMotion === true` (renders a calm static centered/wrapped strip).

### 4.6 Projects Showcase — 3D Perspective Depth Deck & Living Preview (`src/components/sections/ProjectsShowcase.tsx` + `src/components/ui/ProjectModal.tsx`)
- **Tier 1 — 4 Flagship Cards (`data-testid="flagship-deck"`, fixed 4 cards):**
  - Wrap deck in `perspective: 1400px` on desktop (`>= 1024px`).
  - Upgrade GSAP `ScrollTrigger` scrub on receding cards: `scale: 0.92`, `rotateX: -3.5`, `y: -14`, `opacity: 0.64`, `transformOrigin: 'top center'`, keeping `will-change: transform, opacity` clean.
  - Wrap each Flagship card with `SpotlightCard` tinted dynamically using `project.accentHex` (converted to RGB via a tiny `hexToRgbString` helper) + a soft top-corner radial ambient bloom matching `project.accentHex`.
  - **Internal Screenshot Scroll Parallax:** Inside each Flagship `16:10` browser frame, the `<img>` renders at `scale-[1.08]` and scrubs `yPercent: -3.5 → +3.5` smoothly with ScrollTrigger on desktop (static on mobile & reduced-motion).
  - **Contextual Cursor Pill (`Inspect ↗` / `Xem chi tiết ↗`):** Inside each Flagship browser button, on fine-pointer desktop (`!reducedMotion && !coarsePointer`), a frosted dark pill (`bg-[#0B0E14]/88 backdrop-blur-md border border-white/20`) tracks the pointer inside the frame via `useMotionValue` + `useSpring({ stiffness: 320, damping: 26 })` (zero React re-renders, native cursor remains visible!). On mobile/reduced-motion, falls back cleanly to the static corner label.
- **Tier 2 — Deployed Index (`data-testid="deployed-index"`, 10 projects):**
  - Add `.mask-fade-x` horizontal scroll polish on narrow screens for the filter tab bar while keeping all `role="tab"` elements and `layoutId="project-filter-pill"` intact.
  - Upgrade the desktop floating hover preview card: compute pointer X delta in `handleIndexMouseMove` to feed a `useSpring` `previewRotate` (`clamp(-5deg, +5deg)`), giving the floating card organic velocity tilt as the cursor glides down rows, plus an `AnimatePresence mode="popLayout"` crossfade when switching screenshots and a subtle `project.accentHex` top accent bar.
- **ProjectModal:**
  - Keep `data-lenis-prevent`, focus trap, Escape dismiss, and all links/tests intact.
  - Add refined spring scale-in (`stiffness: 320, damping: 28`), subtle `clip-path` image reveal on open, and staggered fade-up (`40ms` stagger) on technical highlights.

### 4.7 Global Tactile Section Upgrades
- **`Navbar.tsx`:**
  - Replace static active background on desktop nav links with a spring-gliding **`motion.span` `layoutId="nav-active-pill"`** (`stiffness: 380, damping: 30`) so scrolling across sections visibly slides the illuminated pill from item to item.
  - Upgrade scrolled backdrop to `backdrop-blur-xl` + subtle inner highlight border.
- **`AboutJourney.tsx`:**
  - Preserve `data-testid="journey-svg-spine"`, word-scrub manifesto, and milestone node pops.
  - Upgrade story card, certifications card, and all 4 milestone cards to `SpotlightCard` with clean GPU-only scroll-triggered staggered slide-up reveals (`y: 20 → 0`, `opacity: 0 → 1`).
- **`SkillsWorkbench.tsx`:**
  - Wrap the 4 skill pillar cards in `SpotlightCard` with staggered `whileInView` reveal (`viewport={{ once: true, amount: 0.15 }}`).
  - Keep `aria-pressed`, `data-testid="skill-proof-strip"`, and spring tactile pills; add subtle `layout` transitions on the proof strip cards.
- **`ServicesWorkflow.tsx`:**
  - Wrap the 3 offering cards and 4-step workflow container in `SpotlightCard` with staggered `whileInView` entrance.
  - Enhance the `"Trao đổi gói này"` / `"Discuss this service"` CTA with `.ms-sheen-btn` hover polish.
- **`ContactLaunchpad.tsx` & `Footer.tsx`:**
  - Wrap the 7 direct channel cards in `SpotlightCard` (preserving `data-testid="contact-channel-*"` and peeking `RaccoonMascot` mood reactions!).
  - Upgrade intent selector buttons with a spring-gliding `motion.span` `layoutId="contact-intent-pill"`.
  - Wrap `"Mở Gmail gửi ngay"` / `"Open in Gmail"` and Footer `"Lên đầu trang"` / `"Back to top"` in `MagneticButton` + `.ms-sheen-btn`.

---

## 5. Constraints & Verification Criteria

1. **All existing tests must stay green** (`npm run typecheck`, `npm test` — 7 existing test files / 23 tests) plus **new unit/component tests** covering:
   - `SignatureCurtain` (renders once per session, sets `sessionStorage`, skips immediately on `prefers-reduced-motion` or repeat visit, dismisses on Escape/click).
   - `KineticMarquee` (renders all verified tech labels, zero `requestAnimationFrame` under `prefers-reduced-motion`).
   - `SpotlightCard` & `MagneticButton` (graceful no-op on coarse pointer / reduced motion, preserves child links/buttons accessibility).
   - `HeroAndShell.test.tsx` continues verifying zero continuous `requestAnimationFrame` loops under `prefers-reduced-motion`.
   - `theme-contrast.test.ts` continues verifying Light Mode WCAG 2.2 AA contrast `>= 4.5:1`.
2. **Production Build & Live Browser QA:**
   - `npm run build` succeeds with zero TypeScript or Vite warnings/errors and lean chunk sizes.
   - Deployed live to `https://portfolio.thinh-raccoon.workers.dev` via Cloudflare Workers Static Assets and verified in live browser across Dark Mode, Light Mode, VI/EN toggle, desktop (`1440×900`) and mobile viewport (`390×844`) with 0 console errors and 0 failed network requests.

---

## 6. Left to Builder / Implementation Guardrails

- **Exact micro-tuning:** CSS keyframe durations, spring stiffness/damping curves, and placement of the small `hexToRgb` helper (`src/lib/color.ts` or inside `SpotlightCard.tsx`).
- **Builder-verified layout & 60fps guardrails:**
  1. `SpotlightCard` must clip its radial/border glow inside an inner `pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]` layer rather than forcing `overflow-hidden` on the outer element, preserving outside-positioned children such as `AboutJourney`'s `-left-[35px]` timeline dots.
  2. `KineticMarquee` must mount its `useAnimationFrame` runner only inside an active-only child component when `!reducedMotion && isVisible`, guaranteeing zero `requestAnimationFrame` callbacks under `prefers-reduced-motion` or offscreen.
  3. On Flagship screenshots, separate GSAP scroll-scrubbed `yPercent` parallax (outer wrapper) from CSS hover zoom (`<img>`) so `transition-transform` never fights GSAP scrub.
  4. Apply `transformPerspective: 1400` per Flagship card inside GSAP rather than `perspective` on the parent deck container so `lg:sticky` positioning and vanishing points stay clean on every card.
- **Task breakdown & TDD sequence:** To be defined in `superpowers:writing-plans` immediately upon user approval of this design doc.
