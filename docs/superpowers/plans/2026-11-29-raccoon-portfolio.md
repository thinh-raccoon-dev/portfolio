# Thinh.Raccoon.Dev Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bilingual (VI/EN), dual-theme (Nocturnal Dark / Daylight Light) interactive portfolio for Lại Văn Thịnh (`Thinh.Raccoon.Dev`) showcasing 8 verified live deployed projects with real screenshots, a two-layer Raccoon mascot system, and non-repetitive section motion choreography.

**Architecture:** Static Vite + React 19 + TypeScript + Tailwind CSS v4 SPA configured with relative asset paths (`base: './'`) so `dist/` deploys identically to Vercel and GitHub Pages. GSAP ScrollTrigger + Lenis drives 60fps scroll-linked mechanics (scrubbed text, SVG timeline self-draw, 4-card Flagship depth deck), while Motion handles layout morphing, modal springs, interactive tabs, and mascot reactions; all copy and project records live in strongly typed `src/data/` modules.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), GSAP (`ScrollTrigger`), Motion (`motion/react`), Lenis, Lucide React, Vitest + React Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-29-raccoon-portfolio-design.md`

## Global Constraints

- Static SPA build (`dist/`) deployable to both Vercel (`/`) and GitHub Pages (`/<repo>/`): `vite.config.ts` uses `base: './'` and all `public/` image paths resolve via `assetUrl()` using `import.meta.env.BASE_URL`.
- Default language is Vietnamese (`vi`); full parity bilingual toggle to English (`en`).
- Default theme is Nocturnal Raccoon Dark (`dark`, `#0B0E14` base, `#121824` surface, `#182235` elevated, `#F3EFE6` primary text, `#FF9640` amber accent, `#2B4C7E` navy, `#34D399` emerald live); full toggle to Daylight Editorial Light (`light`, `#F6F2E9` base, `#FFFFFF` surface, `#121824` primary text, `#D96B16` deep amber, `#183059` navy, `#059669` mint).
- Typography uses full Vietnamese-subset Google Fonts: `Bricolage Grotesque` (display), `Be Vietnam Pro` (body/UI), `JetBrains Mono` (indices/code/tags).
- Exact contact details verbatim: Email `thinh.raccoon@gmail.com`, Phone 1 `0559642921`, Phone 2 `0775068754`, Zalo `https://zalo.me/0559642921`, Telegram `https://t.me/RaccoonDev0109` (`@RaccoonDev0109`), Facebook `https://www.facebook.com/lai.thinh.575321/`, GitHub `https://github.com/thinh-raccoon-dev`.
- Exact 8 live deployed projects only (no `HappyBirthDay_Ken`, no undeployed repos): 4 Flagship (`ALBA 34`, `KŌBŌ`, `Hộ chiếu Trải nghiệm Đồng Tháp`, `AniVSub`) + 4 More (`PRM393 Exam Studio`, `Đồng Tháp Smart Travel`, `Raccoon.phim`, `Rimberio Coffee`), each using real captured screenshots stored in `public/images/projects/`.
- Two-layer Raccoon mascot with NO persistent floating corner widget: Layer 1 uploaded portrait (`public/images/raccoon-portrait.jpg`) in Hero; Layer 2 vector SVG `RaccoonMascot` in 3 anchors — Navbar (`40×40`), Hero Portrait Studio Seal (`76×76`), and Contact Peeking Bust (`148×96`) — plus top-edge `RaccoonTailProgress`.
- GPU-composited animations (`transform`, `opacity`, `clip-path`) only; full `prefers-reduced-motion` bypass; hover-follow previews & 3D tilt disabled on coarse pointers (`pointer: coarse`); WCAG 2.2 AA contrast & keyboard navigation.

## Review Focus

- **GitHub Pages subpath asset paths:** Hardcoded `/images/...` breaks on `/<repo>/` deployments; `assetUrl()` must prepend `import.meta.env.BASE_URL` cleanly without double slashes (tested in Task 1).
- **Blocked or corrupt `localStorage`:** Private browsing / invalid saved values for `raccoon-theme` or `raccoon-lang` must fall back safely to `'dark'` and `'vi'` without throwing (tested in Task 2).
- **Filter switching vs. Tier 1 stability & optional GitHub links:** Switching Tier 2 filter tabs must never alter Tier 1's 4 Flagship cards, never yield an empty tab, and never render a broken GitHub link for `AniVSub` (tested in Task 4).
- **Unavailable Clipboard API:** Clicking 1-click Copy on non-HTTPS or restricted browsers where `navigator.clipboard` is absent or rejects must fall back cleanly without unhandled rejections and still announce toast feedback (tested in Task 5).
- **Vietnamese diacritics & URL-reserved characters in Gmail Composer:** Names/messages with accents, `&`, `?`, `#`, and newlines must encode cleanly in `buildGmailComposeUrl()`, and empty fields must still produce a valid default greeting (tested in Task 2 & Task 5).

---

## File Map

- `index.html`, `vite.config.ts`, `tsconfig.json`, `package.json` — Build, test, font loading, anti-FOUC theme bootstrap, SVG raccoon favicon.
- `public/images/raccoon-portrait.jpg` & `public/images/projects/*.png` — User portrait + 8 live site captures; `scripts/capture-screenshots.mjs` one-time capture utility.
- `src/index.css` — Tailwind v4 setup + Nocturnal Dark / Daylight Light CSS tokens + striped-tail & reduced-motion utilities.
- `src/types/portfolio.ts` — Shared TypeScript domain contracts (`Locale`, `Theme`, `ProjectCategory`, `ProjectFilterTab`, `ProjectItem`, `SkillGroup`, `ServiceItem`, `ServiceIntentId`, `ContactChannelId`, `MascotMood`).
- `src/lib/assets.ts`, `src/lib/contact.ts`, `src/lib/projects.ts` — Pure helpers (`assetUrl`, `buildGmailComposeUrl`, `buildFormattedInquiry`, `copyTextSafely`, `filterIndexProjects`).
- `src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`, `src/data/services.ts`, `src/data/translations.ts` — Authoritative personal, project, skill, service, and bilingual copy modules.
- `src/context/ThemeContext.tsx`, `src/context/LanguageContext.tsx` — Persistent theme & language providers.
- `src/hooks/useReducedMotionPref.ts`, `src/hooks/usePointerPosition.ts` — Motion accessibility and throttled pointer hooks.
- `src/components/mascot/RaccoonMascot.tsx`, `src/components/mascot/NocturnalCanvas.tsx` — Vector raccoon SVG rig (gaze tracking, sunglasses flip, moods) and Hero ambient night-sky `<canvas>`.
- `src/components/layout/Navbar.tsx`, `RaccoonTailProgress.tsx`, `SmoothScroll.tsx`, `Footer.tsx` — Shell, navigation, Lenis/GSAP integration, striped-tail progress.
- `src/components/sections/Hero.tsx`, `AboutJourney.tsx`, `ProjectsShowcase.tsx`, `SkillsWorkbench.tsx`, `ServicesWorkflow.tsx`, `ContactLaunchpad.tsx` — Six distinct non-repetitive section experiences.
- `src/components/ui/ProjectModal.tsx`, `Toast.tsx` — Accessible project detail modal and `aria-live` toast system.
- `src/App.tsx`, `src/main.tsx` — Application wiring.

---

### Task 1: Project Scaffold, Theme Tokens, Portrait & 8 Live Project Screenshots

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/index.css`, `src/main.tsx`, `src/test/setup.ts`
- Create: `src/lib/assets.ts`
- Create: `public/favicon.svg`, `public/images/raccoon-portrait.jpg`, `public/images/projects/*.png` (8 captures)
- Create: `scripts/capture-screenshots.mjs`
- Test: `src/lib/assets.test.ts`

**Interfaces:**
- Produces:
  - `assetUrl(relativePath: string, baseUrl?: string): string` in `src/lib/assets.ts`
  - `PROJECT_SCREENSHOT_SLUGS: readonly string[]` (`['alba-34', 'kobo', 'dtst-passport', 'anivsub', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee']`)
  - npm scripts: `dev`, `build`, `preview`, `typecheck`, `test`

- [ ] **Step 1: Initialize git repo and scaffold Vite + React 19 + TypeScript + Tailwind v4 + Vitest dependencies**

Initialize git in `c:\Users\kokes\OneDrive\Desktop\Portfolio`, create `.gitignore` (`node_modules`, `dist`, `.vite`), `package.json` with dependencies (`react`, `react-dom`, `gsap`, `motion`, `lenis`, `lucide-react`) and devDependencies (`vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss`, `typescript`, `@types/react`, `@types/react-dom`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`), then install with `npm install`.

- [ ] **Step 2: Configure `vite.config.ts`, `tsconfig.json`, `index.html`, `public/favicon.svg`, `src/index.css`, and `src/test/setup.ts`**

- `vite.config.ts`: `base: './'`, plugins `[react(), tailwindcss()]`, Vitest config (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`).
- `index.html`: `<html lang="vi" data-theme="dark">`, preconnect + Google Fonts (`Bricolage Grotesque:wght@500;600;700;800`, `Be Vietnam Pro:wght@400;500;600;700`, `JetBrains Mono:wght@400;500;600`), anti-FOUC inline script reading `localStorage.getItem('raccoon-theme')` inside `try/catch`, SEO title & description, favicon `./favicon.svg`.
- `src/index.css`: `@import "tailwindcss";` plus exact Nocturnal Dark (`[data-theme="dark"]`) and Daylight Editorial Light (`[data-theme="light"]`) CSS custom properties from Spec Section 5, custom typography rules, smooth focus rings, and `@media (prefers-reduced-motion: reduce)` guards.

- [ ] **Step 3: Copy portrait image and capture real `1440×900` screenshots of all 8 live deployed URLs**

Copy `C:/Users/kokes/.gemini/antigravity/brain/e9d8c42c-2816-487d-8af1-70fa2de39720/.user_uploaded/media_1795925746475_329e80a8.jpg` to `public/images/raccoon-portrait.jpg`.
Write `scripts/capture-screenshots.mjs` invoking local Chrome headless (`--headless=new --window-size=1440,900 --virtual-time-budget=8000 --hide-scrollbars`) to capture all 8 live URLs from Spec Section 7.4 into `public/images/projects/<slug>.png`. Run `node scripts/capture-screenshots.mjs` and inspect every generated image file size (> 10 KB) and visual quality.

- [ ] **Step 4: Write failing asset resolution & manifest test in `src/lib/assets.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { assetUrl, PROJECT_SCREENSHOT_SLUGS } from './assets';

describe('assetUrl and public media manifest', () => {
  it('resolves relative paths cleanly for both root and GitHub Pages subpaths', () => {
    expect(assetUrl('images/raccoon-portrait.jpg', '/')).toBe('/images/raccoon-portrait.jpg');
    expect(assetUrl('/images/raccoon-portrait.jpg', './')).toBe('./images/raccoon-portrait.jpg');
    expect(assetUrl('images/projects/alba-34.png', '/Portfolio/')).toBe('/Portfolio/images/projects/alba-34.png');
  });

  it('has portrait and all 8 live project screenshots present on disk', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, 'images/raccoon-portrait.jpg'))).toBe(true);
    expect(PROJECT_SCREENSHOT_SLUGS).toHaveLength(8);
    for (const slug of PROJECT_SCREENSHOT_SLUGS) {
      const filePath = path.join(publicDir, `images/projects/${slug}.png`);
      expect(fs.existsSync(filePath)).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(10_000);
    }
  });
});
```

- [ ] **Step 5: Run test to verify failure, implement `src/lib/assets.ts`, and re-run to verify PASS**

Run: `npx vitest run src/lib/assets.test.ts` → expect FAIL before creating `src/lib/assets.ts`, then implement `assetUrl(relativePath, baseUrl = import.meta.env.BASE_URL)` stripping leading slashes on `relativePath` and normalizing trailing slash on `baseUrl`, then re-run → expect PASS.

- [ ] **Step 6: Commit Task 1**

```bash
git add .gitignore package.json package-lock.json vite.config.ts tsconfig.json index.html public src/index.css src/test src/lib/assets.ts src/lib/assets.test.ts scripts/capture-screenshots.mjs docs
git commit -m "feat: scaffold Vite React Tailwind portfolio with tokens and live project captures"
```

---

### Task 2: Domain Data, Bilingual VI/EN Dictionary, Contact Helpers & Context Providers

**Files:**
- Create: `src/types/portfolio.ts`
- Create: `src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`, `src/data/services.ts`, `src/data/translations.ts`
- Create: `src/lib/contact.ts`, `src/lib/projects.ts`
- Create: `src/context/ThemeContext.tsx`, `src/context/LanguageContext.tsx`
- Test: `src/lib/portfolio-data.test.ts`, `src/context/providers.test.tsx`

**Interfaces:**
- Consumes: `assetUrl` from `src/lib/assets.ts`
- Produces:
  - Types in `src/types/portfolio.ts`: `Locale` (`'vi' | 'en'`), `Theme` (`'dark' | 'light'`), `LocalizedText` (`{ vi: string; en: string }`), `ProjectCategory` (`'creative' | 'fullstack' | 'media-edtech'`), `ProjectFilterTab` (`'more' | 'all' | ProjectCategory`), `ProjectItem`, `SkillGroup`, `ServiceIntentId` (`'hiring' | 'landing' | 'fullstack' | 'other'`), `ServiceItem`, `WorkflowStep`, `ContactChannelId` (`'email' | 'phone1' | 'phone2' | 'zalo' | 'telegram' | 'facebook' | 'github'`), `MascotMood` (`'idle' | 'curious' | 'email' | 'phone' | 'zalo' | 'telegram' | 'facebook' | 'github' | 'copied'`)
  - Data exports: `PROFILE`, `CONTACT_CHANNELS`, `JOURNEY_MILESTONES` (`src/data/profile.ts`); `PROJECTS` (`src/data/projects.ts`); `SKILL_GROUPS` (`src/data/skills.ts`); `SERVICES`, `WORKFLOW_STEPS` (`src/data/services.ts`); `TRANSLATIONS` (`src/data/translations.ts`)
  - Helpers: `filterIndexProjects(projects: ProjectItem[], tab: ProjectFilterTab): ProjectItem[]` (`src/lib/projects.ts`); `buildGmailComposeUrl(params: { to: string; locale: Locale; intent: ServiceIntentId; senderName: string; message: string }): string`, `buildFormattedInquiry(...)`, `copyTextSafely(text: string): Promise<boolean>` (`src/lib/contact.ts`)
  - Providers/hooks: `ThemeProvider`, `useTheme()` (`{ theme, toggleTheme, setTheme }`); `LanguageProvider`, `useLanguage()` (`{ locale, setLocale, toggleLocale, t }`)

- [ ] **Step 1: Write failing tests in `src/lib/portfolio-data.test.ts` and `src/context/providers.test.tsx`**

Pin:
- Exact 6+ user contact values (`thinh.raccoon@gmail.com`, `0559642921`, `0775068754`, `https://zalo.me/0559642921`, `https://t.me/RaccoonDev0109`, `https://www.facebook.com/lai.thinh.575321/`, `https://github.com/thinh-raccoon-dev`).
- Exact 8 live URLs in `PROJECTS`: 4 `'flagship'` (`alba-34`, `kobo`, `dtst-passport`, `anivsub`) and 4 `'more'` (`prm393-studio`, `dtst-landing`, `raccoon-phim`, `rimberio-coffee`); `anivsub.github === undefined`; every skill `projectIds` references valid IDs in `PROJECTS`.
- `filterIndexProjects`: `'more'` returns 4 items, `'all'` returns 8, `'creative'` returns 4, `'fullstack'` returns 3, `'media-edtech'` returns 3 (every tab non-empty).
- `TRANSLATIONS.vi` and `TRANSLATIONS.en` share identical recursive key structure.
- `buildGmailComposeUrl` properly encodes Vietnamese diacritics, `&`, `?`, `#`, and newlines, and produces a non-empty greeting even when `senderName` and `message` are blank.
- `ThemeProvider` & `LanguageProvider` default to `'dark'` / `'vi'`, update `document.documentElement.dataset.theme` and `lang`, persist to `localStorage`, and survive `localStorage` throwing `SecurityError` or returning `'invalid'`.

- [ ] **Step 2: Run tests to verify failure**

Run: `npx vitest run src/lib/portfolio-data.test.ts src/context/providers.test.tsx` → Expected: FAIL (modules missing).

- [ ] **Step 3: Implement types, data modules, helpers, and context providers**

Author authentic, concise Vietnamese & English copy reflecting Lại Văn Thịnh (`Creative Full-stack Developer`), Software Engineering at FPT University, real project highlights from Spec Section 7.4, and safe `try/catch` storage wrappers + clipboard fallback (`navigator.clipboard.writeText` → hidden `textarea` `execCommand('copy')` fallback).

- [ ] **Step 4: Run tests to verify PASS**

Run: `npx vitest run src/lib/portfolio-data.test.ts src/context/providers.test.tsx` → Expected: PASS (all assertions green).

- [ ] **Step 5: Commit Task 2**

```bash
git add src/types src/data src/lib/contact.ts src/lib/projects.ts src/lib/portfolio-data.test.ts src/context
git commit -m "feat: add typed bilingual portfolio data, contact helpers, and theme/language providers"
```

---

### Task 3: Two-Layer Raccoon Mascot System, Global Shell & Hero

**Files:**
- Create: `src/hooks/useReducedMotionPref.ts`, `src/hooks/usePointerPosition.ts`
- Create: `src/components/mascot/RaccoonMascot.tsx`, `src/components/mascot/NocturnalCanvas.tsx`
- Create: `src/components/layout/RaccoonTailProgress.tsx`, `src/components/layout/Navbar.tsx`, `src/components/layout/SmoothScroll.tsx`
- Create: `src/components/sections/Hero.tsx`
- Test: `src/components/HeroAndShell.test.tsx`

**Interfaces:**
- Consumes: `useTheme`, `useLanguage`, `PROFILE`, `assetUrl`
- Produces:
  - `useReducedMotionPref(): boolean`
  - `RaccoonMascot(props: { variant: 'navbar' | 'seal' | 'peeking'; mood?: MascotMood; speechText?: string; className?: string })` — renders `data-sunglasses="on" | "off"` synced to `theme === 'light'`, smooth RAF `lerp` gaze pupils toward viewport pointer (static centered when `reducedMotion === true`), contextual paws/ears/bubble in `'peeking'` variant.
  - `Navbar(props: { activeSection?: string })`, `RaccoonTailProgress()`, `SmoothScroll(props: { children: ReactNode })`, `Hero()`

- [ ] **Step 1: Write failing tests in `src/components/HeroAndShell.test.tsx`**

Verify:
- `Navbar` renders brand `Thinh.Raccoon.Dev` with `RaccoonMascot` (`variant="navbar"`), starts in `'dark'` (`data-sunglasses="off"`) and `'vi'`.
- Clicking the theme toggle switches `document.documentElement.dataset.theme` to `'light'` and flips all rendered `RaccoonMascot` instances to `data-sunglasses="on"`.
- Clicking the language toggle switches Hero headline/CTA between Vietnamese and English.
- `Hero` renders `img` pointing to resolved `raccoon-portrait.jpg`, the `76×76` Studio Seal `RaccoonMascot`, availability status pill, and dual CTAs (`#projects`, `#contact`).
- When `matchMedia('(prefers-reduced-motion: reduce)')` matches, `NocturnalCanvas` & `Hero` render cleanly without calling `requestAnimationFrame` loops.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run src/components/HeroAndShell.test.tsx` → Expected: FAIL.

- [ ] **Step 3: Implement hooks, RaccoonMascot SVG rig, NocturnalCanvas, shell layout & Hero**

Key visual craft details:
- `RaccoonMascot.tsx`: Hand-crafted geometric-editorial SVG raccoon matching the portrait (charcoal eye mask, warm silver-ivory fur tufts, dark-rimmed glasses with animated dark lenses sliding smoothly over eyes in Light Mode, amber eye gleam in Dark Mode, reactive ear twitch & subtle paws in `'peeking'` variant).
- `NocturnalCanvas.tsx`: Subtle nocturnal firefly & constellation lines in Dark Mode / warm sunlit dust motes in Light Mode, paused via `IntersectionObserver` when scrolled past Hero and disabled on `prefers-reduced-motion`.
- `RaccoonTailProgress.tsx`: Fixed 4px striped raccoon-tail progress track at top of viewport (`scaleX` GPU transform) with glowing amber tip.
- `Hero.tsx`: Asymmetric editorial split — left side kinetic line-masked display headline (`Bricolage Grotesque`), crisp role subcopy, availability pulse badge, dual magnetic CTAs, compact proof strip (`8 Live Projects · Full-stack & Creative UI`); right side studio-blended portrait card (`raccoon-portrait.jpg` with dark vignette feather in Dark Mode, tailored navy border in Light Mode, smooth desktop 3D cursor tilt + specular rim glow, overlapping `76×76` Studio Seal `RaccoonMascot`).

- [ ] **Step 4: Run test to verify PASS**

Run: `npx vitest run src/components/HeroAndShell.test.tsx` → Expected: PASS.

- [ ] **Step 5: Commit Task 3**

```bash
git add src/hooks src/components/mascot src/components/layout/Navbar.tsx src/components/layout/RaccoonTailProgress.tsx src/components/layout/SmoothScroll.tsx src/components/sections/Hero.tsx src/components/HeroAndShell.test.tsx
git commit -m "feat: add interactive RaccoonMascot rig, NocturnalCanvas, shell, and Hero section"
```

---

### Task 4: About & Self-Drawing SVG Journey + Two-Tier Projects Showcase & Modal

**Files:**
- Create: `src/components/sections/AboutJourney.tsx`
- Create: `src/components/ui/ProjectModal.tsx`
- Create: `src/components/sections/ProjectsShowcase.tsx`
- Test: `src/components/ProjectsShowcase.test.tsx`

**Interfaces:**
- Consumes: `PROJECTS`, `JOURNEY_MILESTONES`, `filterIndexProjects`, `useLanguage`, `useReducedMotionPref`, `assetUrl`
- Produces:
  - `AboutJourney()`
  - `ProjectModal(props: { project: ProjectItem | null; onClose: () => void })`
  - `ProjectsShowcase(props: { onSelectProject: (project: ProjectItem) => void })`

- [ ] **Step 1: Write failing tests in `src/components/ProjectsShowcase.test.tsx`**

Verify:
- Tier 1 renders exactly the 4 Flagship projects (`ALBA 34`, `KŌBŌ`, `Hộ chiếu Trải nghiệm Đồng Tháp`, `AniVSub`) inside `[data-testid="flagship-deck"]`.
- Tier 2 (`[data-testid="deployed-index"]`) defaults to tab `'more'`, showing the 4 non-flagship projects (`PRM393 Exam Studio`, `Đồng Tháp Smart Travel`, `Raccoon.phim`, `Rimberio Coffee`) with zero duplication of Tier 1.
- Switching Tier 2 tabs (`all`, `creative`, `fullstack`, `media-edtech`) updates Tier 2 row counts (`8`, `4`, `3`, `3`) while `[data-testid="flagship-deck"]` remains strictly at 4 cards.
- Clicking a project row/card triggers `onSelectProject`; rendering `ProjectModal` with `anivsub` shows Live link (`https://anivsub.vercel.app`) and renders NO GitHub link; rendering `ProjectModal` with `alba-34` shows both Live & GitHub links; pressing `Escape` invokes `onClose`.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run src/components/ProjectsShowcase.test.tsx` → Expected: FAIL.

- [ ] **Step 3: Implement `AboutJourney.tsx`, `ProjectModal.tsx`, and `ProjectsShowcase.tsx`**

Key non-repetitive motion details:
- `AboutJourney.tsx`: GSAP `ScrollTrigger` scrubs word-by-word opacity/color highlight across Thịnh's manifesto paragraph + animates `stroke-dashoffset` along a vertical SVG spine whose 4 milestone nodes (starting with FPT University Software Engineering) spring active as the stroke reaches each node (falls back to full opacity & drawn line on `reducedMotion`).
- `ProjectsShowcase.tsx`:
  - **Tier 1 (Flagship Depth Deck):** Desktop `>= 1024px` sticky/stacked depth layering via GSAP `ScrollTrigger` (subtle scale-down & dim compression as next flagship card glides over; clean vertical cards on `< 1024px` or reduced motion) with real 16:10 screenshot frames, rolling index `01/04`–`04/04`, tech badges, Live + optional GitHub links, and "Chi tiết" trigger.
  - **Tier 2 (Deployed Index & Filter):** `layoutId` spring-morphing category tabs + editorial index rows; on desktop (`pointer: fine`), hovering smoothly slides a `useSpring` floating screenshot preview card beside the cursor; on touch/mobile, shows compact inline thumbnail & tap-to-open modal.
- `ProjectModal.tsx`: Accessible `role="dialog"` (`aria-modal="true"`), body scroll lock, Escape & backdrop dismissal, focus management, full screenshot, role/highlights/stack, Live & conditional GitHub buttons.

- [ ] **Step 4: Run test to verify PASS**

Run: `npx vitest run src/components/ProjectsShowcase.test.tsx` → Expected: PASS.

- [ ] **Step 5: Commit Task 4**

```bash
git add src/components/sections/AboutJourney.tsx src/components/ui/ProjectModal.tsx src/components/sections/ProjectsShowcase.tsx src/components/ProjectsShowcase.test.tsx
git commit -m "feat: add scroll-drawn AboutJourney, two-tier ProjectsShowcase, and accessible ProjectModal"
```

---

### Task 5: Skills Workbench, Freelance Services Workflow, Contact Launchpad & Full App Wiring

**Files:**
- Create: `src/components/sections/SkillsWorkbench.tsx`
- Create: `src/components/sections/ServicesWorkflow.tsx`
- Create: `src/components/ui/Toast.tsx`
- Create: `src/components/sections/ContactLaunchpad.tsx`
- Create: `src/components/layout/Footer.tsx`
- Modify: `src/App.tsx`, `src/main.tsx`
- Test: `src/components/SkillsServicesContact.test.tsx`

**Interfaces:**
- Consumes: `SKILL_GROUPS`, `SERVICES`, `WORKFLOW_STEPS`, `CONTACT_CHANNELS`, `PROJECTS`, `RaccoonMascot`, `ProjectModal`, `buildGmailComposeUrl`, `buildFormattedInquiry`, `copyTextSafely`, `useTheme`, `useLanguage`
- Produces:
  - `SkillsWorkbench(props: { onSelectProject: (project: ProjectItem) => void })`
  - `ServicesWorkflow(props: { onBookService: (intent: ServiceIntentId) => void })`
  - `ContactLaunchpad(props: { selectedIntent: ServiceIntentId; onIntentChange: (intent: ServiceIntentId) => void; onNotify: (message: string) => void })`
  - `Toast(props: { message: string | null })`
  - `App()` wiring all 6 sections, shared `activeProject` modal state, `contactIntent`, and `Toast`.

- [ ] **Step 1: Write failing tests in `src/components/SkillsServicesContact.test.tsx`**

Verify:
- `SkillsWorkbench`: clicking skill `React 19` marks it pressed (`aria-pressed="true"`), reveals the linked deployed projects (`Hộ chiếu Trải nghiệm Đồng Tháp`, `AniVSub`, `Đồng Tháp Smart Travel`), and clicking a linked project invokes `onSelectProject`.
- `ServicesWorkflow`: clicking step tabs switches workflow detail panel; clicking a service card CTA invokes `onBookService` with that service's intent (`'landing' | 'fullstack'`).
- `ContactLaunchpad`: renders all 6+ channels with exact links/phones (`thinh.raccoon@gmail.com`, `0559 642 921`, `0775 068 754`, Zalo, Telegram, Facebook, GitHub); hovering Telegram/Zalo updates peeking `RaccoonMascot` speech/mood; clicking Copy when `navigator.clipboard` is undefined does NOT throw and invokes `onNotify`; typing a Vietnamese message updates the Gmail compose link with encoded subject & body.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run src/components/SkillsServicesContact.test.tsx` → Expected: FAIL.

- [ ] **Step 3: Implement `SkillsWorkbench`, `ServicesWorkflow`, `Toast`, `ContactLaunchpad`, `Footer`, and wire `App.tsx`**

Key non-repetitive motion details:
- `SkillsWorkbench.tsx`: Interactive workbench where each skill pill has tactile spring magnetic pull on desktop hover and acts as a toggle filter lighting up a "Dự án chứng minh" proof strip below with clickable live project chips.
- `ServicesWorkflow.tsx`: 3 freelance service cards with subtle glowing border shift + interactive 4-step workflow bar with sliding amber/paw indicator (`layoutId`) and clip-path panel transitions.
- `ContactLaunchpad.tsx`: Peeking `148×96` `RaccoonMascot` perched on the top card edge reacting to hovered contact channels + 6-channel Launchpad grid (1-click Copy + direct launch) + Zero-Backend Quick Message Composer (intent chips, name, note → open Gmail or Copy & open Zalo/Telegram).
- `App.tsx`: Wraps `ThemeProvider` → `LanguageProvider` → `SmoothScroll`, renders `RaccoonTailProgress`, `Navbar`, all 6 sections in order, `Footer`, `ProjectModal`, and `Toast`.

- [ ] **Step 4: Run full unit & component test suite**

Run: `npx vitest run` → Expected: ALL test suites PASS.

- [ ] **Step 5: Commit Task 5**

```bash
git add src/components/sections/SkillsWorkbench.tsx src/components/sections/ServicesWorkflow.tsx src/components/sections/ContactLaunchpad.tsx src/components/ui/Toast.tsx src/components/layout/Footer.tsx src/App.tsx src/main.tsx src/components/SkillsServicesContact.test.tsx
git commit -m "feat: add SkillsWorkbench, ServicesWorkflow, ContactLaunchpad, and wire full App"
```

---

### Task 6: Production Build Verification & Live Browser Visual/Responsive QA

**Files:**
- Modify: any CSS/component files requiring visual polish discovered during live QA

- [ ] **Step 1: Run typecheck, full tests, and production build**

Run:
```bash
npm run typecheck
npx vitest run
npm run build
```
Expected: zero TypeScript errors, all Vitest suites passing, clean `dist/` output using relative `./` asset URLs.

- [ ] **Step 2: Verify `dist/` relative asset paths and live preview in browser**

Start `npx vite preview --port 4173` (background daemon), open and inspect Desktop (`1440×900`) and Mobile (`390×844`) across Dark Mode, Light Mode, Vietnamese, and English:
- Verify zero console errors and zero failed network/image requests (all 8 real project screenshots + hero raccoon portrait render sharply).
- Verify zero horizontal overflow (`scrollWidth <= clientWidth`) on both desktop and 390px mobile.
- Verify Navbar Dark↔Light flips Raccoon mascot sunglasses; VI↔EN switches all sections cleanly; Tier 1 Flagship scroll deck + Tier 2 filter tabs + ProjectModal + Skills cross-highlight + Services→Contact jump + Copy toast all work smoothly.
- Stop preview daemon cleanly after verification.

- [ ] **Step 3: Fix any visual/layout polish issues found, re-verify build & tests, and commit**

```bash
npm run typecheck && npx vitest run && npm run build
git add -A
git commit -m "chore: polish responsive layout and motion after live browser QA"
```
