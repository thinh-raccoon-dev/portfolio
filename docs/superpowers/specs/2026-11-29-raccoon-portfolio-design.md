# Design Specification: Thinh.Raccoon.Dev Portfolio

**Date:** 2026-11-29  
**Owner:** Lại Văn Thịnh (`Thinh.Raccoon.Dev`)  
**Workspace:** `c:\Users\kokes\OneDrive\Desktop\Portfolio`  
**Status:** Approved by User (2026-11-29)  

---

## 1. Intent & Why

Build a distinctive, high-craft personal portfolio for **Lại Văn Thịnh (`Thinh.Raccoon.Dev`)**, positioned as a **Creative Full-stack Developer**.

Since launching his earlier minimalist portfolio in June 2026, Thịnh has shipped a much stronger, broader suite of live deployed projects — spanning 60fps interactive Creative Scrollytelling flagship pages (`ALBA 34`, `KŌBŌ`), full-stack platforms (`Hộ chiếu Trải nghiệm Đồng Tháp`, `AniVSub`, `Raccoon.phim`), and EdTech tools (`PRM393 Exam Studio`).

This portfolio exists to serve **two audiences simultaneously**:
1. **IT Recruiters & Engineering Leads (Internship / Fresher / Junior roles):** Need rapid clarity on real shipped systems, architecture depth, full-stack + frontend craftsmanship, clean code links (GitHub), and Software Engineering background (FPT University).
2. **Freelance Clients (Landing Pages & Web Apps):** Need immediate visual proof ("wow factor"), smooth interactive polish, clear freelance service offerings & collaboration steps, and frictionless one-click contact across Vietnamese-preferred channels (Zalo, Telegram, Facebook, Phone, Email).

Brand personality: **Youthful, lively, clever ("hoạt bát, trẻ trung") yet unmistakably professional**, anchored by a **Raccoon mascot & palette** harmonized with Thịnh's bespoke dapper portrait (realistic raccoon wearing glasses in a midnight-navy suit jacket and crisp white shirt against obsidian charcoal).

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Showcase **8 verified live deployed projects** (all HTTP 200) using **real captured screenshots** of each live site, never generic placeholders.
- Deliver **creative, smooth, non-repetitive motion choreography** where every major section has its own distinct interaction mechanic (no recycled identical fade-up animations).
- Implement a **2-layer Raccoon brand identity**: Thịnh's uploaded portrait as the Hero centerpiece + an original interactive vector SVG Raccoon companion that tracks cursor gaze, reacts to Dark/Light mode (glasses ↔ sunglasses), drives a striped-tail scroll progress indicator, and peeks/waves in the Contact section.
- Provide seamless **bilingual Vietnamese / English switching** (defaulting to **Vietnamese**) and **Nocturnal Dark / Daylight Light mode** switching (defaulting to **Dark**).
- Keep the bundle lightweight, static-deployable to **both Vercel and GitHub Pages**, accessible (keyboard navigable, WCAG AA contrast in both themes, `prefers-reduced-motion` compliant), and responsive down to 360px mobile viewports.

### Non-Goals
- No backend server, database, CMS, or third-party form-submission API keys (contact uses a zero-backend Direct Launchpad + quick message composer that opens Gmail or copies ready-to-send text for Zalo/Telegram).
- No multi-page blog, MDX system, or user authentication.
- Do not include personal/informal mini-pages such as `HappyBirthDay_Ken` or un-deployed local prototypes (`RoomFlow`, `SoulDungeon`, `KLinh`).
- No CV PDF generation or download button unless explicitly added later by the user.

### Anti-Goals (Failure even if technically working)
- **Repetitive animation fatigue:** Applying the same `opacity: 0 → 1, y: 24 → 0` scroll fade to every section.
- **Generic "AI portfolio" look:** Purple/magenta neon blobs, Inter-only default typography, cliché glassmorphic cards with stock Unsplash photos.
- **Broken portrait integration:** Dropping the dark-backdrop raccoon portrait into a stark contrasting box instead of blending lighting, framing, and surface palette intentionally.
- **Janky scroll or mobile lockup:** Scroll-jacking that fights touch scrolling, unthrottled mouse listeners causing frame drops, or overlapping sticky stacks on short viewports.
- **Vietnamese font breakage:** Choosing display fonts that lack proper Vietnamese diacritic glyphs (causing ugly system-font fallback on accented letters like `ư`, `ơ`, `ệ`, `ổ`).

---

## 3. Constraints

- **Deployment Compatibility:** Must build as a pure static site (`dist/`) compatible with **both Vercel (root `/`) and GitHub Pages (subpath `/<repo>/`)**. Use `base: './'` (or env-driven base) and resolve static assets under `public/` via `import.meta.env.BASE_URL` so images never 404 on GitHub Pages subpaths.
- **Asset Sourcing:**
  - User portrait source file: `C:/Users/kokes/.gemini/antigravity/brain/e9d8c42c-2816-487d-8af1-70fa2de39720/.user_uploaded/media_1795925746475_329e80a8.jpg` — copy and optimize into `public/images/raccoon-portrait.jpg` (or `.webp` + `.jpg` fallback).
  - Live project screenshots: Capture genuine high-DPI viewport screenshots (`1440×900` desktop) of all 8 live deployed URLs during implementation (e.g., via headless browser / Playwright script or local project assets if a site has slow loading) and save optimized static images in `public/images/projects/<slug>.webp` (or `.png`).
- **Motion & Performance:**
  - Animate GPU-composited properties (`transform`, `opacity`, `clip-path`) only.
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling continuous canvas particle loops, cursor-tracking loops, Lenis inertia, and scroll-pinned transforms while preserving full content legibility and interactive functionality.
  - Disable hover-follow floating previews and 3D tilt on coarse-pointer (`pointer: coarse`) touch devices; provide clean native mobile alternatives.
- **Accessibility:**
  - WCAG 2.2 AA contrast (≥ 4.5:1 body, ≥ 3:1 large display/UI) in **both** Dark and Light themes.
  - Full keyboard support for Language toggle, Theme toggle, Project category filters, Project Detail Modal (focus trap, Escape to close, restore focus), Skills workbench filter, and Copy-to-clipboard toast announcements (`aria-live="polite"`).

---

## 4. Technical Approaches Considered

| Approach | Summary | Trade-offs | Verdict |
|---|---|---|---|
| **A. Vite + React 19 + TypeScript + Tailwind CSS v4 + GSAP + Motion + Lenis** | Static SPA with strongly typed project/i18n modules. **GSAP ScrollTrigger + Lenis** handles scroll-scrubbed/pinned 60fps effects; **Motion** handles layout morphing, springs, modal transitions, and mascot states. | No server API routes (unneeded here). Fast dev/build, tiny static output, effortless deployment to both Vercel and GitHub Pages, easy future project additions via `src/data/projects.ts`. | **Selected by user** |
| **B. Next.js (App Router) + TS + Tailwind v4 + GSAP + Motion** | Mirrors old `PortFolio` and `AniVSub` stack; built-in `next/font` and metadata. | Heavier build loop; requires `output: 'export'` workarounds for GitHub Pages; unnecessary server runtime overhead for a single-page interactive portfolio. | Rejected |
| **C. Pure HTML + CSS + Vanilla JS** | Zero-framework creative dev architecture like `ALBA 34` and `KŌBŌ`. | Highest manual maintenance cost for bilingual i18n, Light/Dark state, project filtering, accessible modals, and adding future projects. | Rejected |

---

## 5. Visual Identity, Palette & Typography

### Theme System: **Nocturnal Raccoon (Default Dark)** + **Daylight Editorial (Light)**
Theme preference persists in `localStorage` (`raccoon-theme`), defaults to `dark` (or respects user toggle cleanly without flash via an inline `<script>` in `index.html`).

#### Dark Mode — *Nocturnal Raccoon* (Default)
- `--bg-base`: `#0B0E14` (Obsidian Charcoal — harmonizes seamlessly with the portrait's dark studio backdrop)
- `--bg-surface`: `#121824` (Midnight Slate)
- `--bg-elevated`: `#182235` (Deep Navy Tint — echoes the raccoon's navy suit)
- `--border-subtle`: `rgba(226, 232, 240, 0.10)`
- `--text-primary`: `#F3EFE6` (Warm Fur Ivory — softer and livelier than sterile `#FFFFFF`)
- `--text-secondary`: `#A6B1C2` (Silver-Gray Fur)
- `--accent-primary`: `#FF9640` (Warm Streetlight Amber — youthful, energetic focal CTA & highlight)
- `--accent-navy`: `#2B4C7E` (Dapper Suit Navy — structured secondary accents & badges)
- `--accent-live`: `#34D399` (Emerald Mint — "Live Deployed" & "Available for work" status pulses)

#### Light Mode — *Daylight Editorial*
- `--bg-base`: `#F6F2E9` (Warm Birch Cream)
- `--bg-surface`: `#FFFFFF` (Crisp Shirt White)
- `--bg-elevated`: `#ECE6D9` (Soft Stone)
- `--border-subtle`: `rgba(17, 24, 39, 0.12)`
- `--text-primary`: `#121824` (Raccoon Mask Charcoal)
- `--text-secondary`: `#4B5568` (Slate Gray)
- `--accent-primary`: `#D96B16` (Deep Burnt Amber — darkened in Light Mode to maintain ≥ 4.5:1 AA contrast)
- `--accent-navy`: `#183059` (Tailored Suit Navy)
- `--accent-live`: `#059669` (Deep Mint Green)

### Typography (Full Vietnamese Diacritic Support — Builder Call)
- **Display / Headings:** `Bricolage Grotesque` (or `Space Grotesk` — both support full `vietnamese` subset via Google Fonts; `Bricolage Grotesque` has expressive, playful-yet-editorial character that fits the youthful raccoon persona)
- **Body / UI:** `Be Vietnam Pro` (purpose-built for crisp Vietnamese & English legibility across all weights)
- **Code / Metadata / Indices:** `JetBrains Mono` (for `01/08` indices, tech tags, status badges, and keyboard hints)

---

## 6. Two-Layer Raccoon Mascot System

1. **Layer 1 — Hero Centerpiece Portrait (`public/images/raccoon-portrait.jpg`)**
   - Displayed in an editorial studio portrait frame in the Hero section (with subtle dark vignette feathering in Dark Mode so it blends effortlessly into `--bg-base`, and a crisp tailored midnight-navy frame in Light Mode).
   - Interactive 3D tilt following cursor position with a subtle moving amber/silver specular sheen along the rim.
   - Companion floating status badge (e.g., green pulsing dot: *"Sẵn sàng: Thực tập / Junior & Freelance"* / *"Open for Internship / Junior & Freelance"*).

2. **Layer 2 — Original Interactive Vector SVG Raccoon Mascot (`RaccoonMascot.tsx`)**
   - Clean, geometric-editorial SVG raccoon head/bust wearing sleek black glasses matching the portrait (charcoal mask, silver-ivory cheeks, subtle ear tufts, optional navy collar cue).
   - **No Persistent Floating Corner Widget** (per user preference for refined editorial balance over a persistent corner pet).
   - **Three Deliberate Placement Anchor Points (`[Design Call]`):**
     1. **Navbar Brand Emblem (`40×40px`):** Always reachable right beside the Dark/Light toggle; renders a crisp simplified version whose sunglasses visibly drop/lift on theme toggle and pupils subtly track pointer movement.
     2. **Hero Portrait Studio Seal (`76×76px` circular badge overlapping the lower corner of the Hero portrait card):** Large enough for full-fidelity cursor-gaze pupil interpolation (`lerp`) and animated sunglasses transition right above the fold without cluttering the viewport.
     3. **Contact Peeking Companion (`148×96px` bust with paws resting on the top border of the Contact Launchpad card):** Full-size interactive raccoon with gaze tracking, theme-synced sunglasses, and contextual micro-expressions/speech bubbles reacting to each hovered contact channel (Email, Phone, Zalo, Telegram, Facebook, GitHub).
   - **Striped-Tail Scroll Progress Bar (`RaccoonTailProgress.tsx`):** A slim top-edge progress track fixed beneath/along the top viewport border, styled with alternating raccoon-tail charcoal/silver bands and a glowing amber tip tracking scroll percentage (`0%–100%`).

---

## 7. Complete Content & Data Specification

### 7.1 Identity & Navigation
- **Name:** Lại Văn Thịnh
- **Brand Handle:** `Thinh.Raccoon.Dev` (navbar logo mark with mini SVG raccoon icon)
- **Role Headline:**
  - VI: `Creative Full-stack Developer` — *"Xây dựng sản phẩm web full-stack chỉn chu và trải nghiệm tương tác đầy sức sống."*
  - EN: `Creative Full-stack Developer` — *"Building reliable full-stack web products and lively, interactive web experiences."*
- **Navbar Controls:**
  - Section links: Giới thiệu (`About`), Dự án (`Projects`), Kỹ năng (`Skills`), Dịch vụ (`Services`), Liên hệ (`Contact`)
  - Compact **VI / EN** segmented toggle
  - Compact **Dark / Light** icon toggle (triggers Raccoon glasses↔sunglasses state)
  - Mobile drawer menu with clean focus management.

### 7.2 Personal Info & 6 Contact Channels (Exact User-Provided Values)
| Channel | Display Value | Action / URL |
|---|---|---|
| **Email** | `thinh.raccoon@gmail.com` | Open Gmail compose (`mail.google.com/mail/?view=cm&fs=1&to=thinh.raccoon@gmail.com...`) + `mailto:` fallback + 1-click Copy |
| **Phone 1 (Primary)** | `0559 642 921` | `tel:0559642921` + 1-click Copy |
| **Phone 2 (Secondary)** | `0775 068 754` | `tel:0775068754` + 1-click Copy |
| **Zalo** | `0559642921` | `https://zalo.me/0559642921` (opens new tab) + 1-click Copy |
| **Telegram** | `@RaccoonDev0109` | `https://t.me/RaccoonDev0109` (opens new tab) |
| **Facebook** | `Lại Thịnh` | `https://www.facebook.com/lai.thinh.575321/` (opens new tab) |
| **GitHub** | `thinh-raccoon-dev` | `https://github.com/thinh-raccoon-dev` (opens new tab) |

**Zero-Backend Quick Message Composer (inside Contact section):**
- Lets a visitor pick an intent chip (*Tuyển dụng / Thực tập*, *Làm Landing Page sáng tạo*, *Phát triển Web App Full-stack*, *Trao đổi khác* — pre-selectable when clicking a Service card CTA), type their name + short message, and immediately trigger:
  1. **Gửi qua Gmail** (opens pre-filled Gmail compose URL with subject & body)
  2. **Chép nội dung & mở Zalo / Telegram** (copies formatted message to clipboard with toast confirmation + direct launch button).

### 7.3 About & Development Journey
- Concise personal narrative highlighting Thịnh's craft: turning ideas into fast, clean full-stack applications and expressive interactive web experiences.
- **Self-Drawing SVG Journey Timeline** (3–4 grounded milestones):
  1. **Nền tảng Kỹ thuật Phần mềm — ĐH FPT** (*Software Engineering, FPT University*): Xây nền tảng vững về thuật toán, OOP, phát triển web & mobile (Flutter/Dart) và tư duy sản phẩm thực tế.
  2. **Bước đầu triển khai Web & Streaming Apps (06/2026)**: Ra mắt các dự án live đầu tiên (*Rimberio Coffee*, *Raccoon.phim*, Portfolio v1) với Next.js, OPhim API và triển khai tự động lên Vercel & GitHub Pages.
  3. **Hệ thống Full-stack & Sản phẩm cộng đồng (10–11/2026)**: Xây dựng hệ thống full-stack thực chiến *Hộ chiếu Trải nghiệm Đồng Tháp* (React 19, Express 5, MongoDB, QR Check-in), nền tảng anime *AniVSub* (Next.js 16, HLS.js, S3, NextAuth) và công cụ ôn thi *PRM393 Exam Studio* cho sinh viên FPT.
  4. **Creative Web & Scrollytelling (Hiện tại)**: Chinh phục trải nghiệm tương tác 60fps (*ALBA 34*, *KŌBŌ*) với Canvas, SVG động, vật lý cuộn — sẵn sàng cho vị trí **Thực tập / Junior Developer** và các dự án **Freelance**.

### 7.4 Eight Verified Live Deployed Projects (`src/data/projects.ts`)

Split into **2 distinct, non-overlapping presentation tiers with unified filtering (`[Design Call]`):**
- **Tier 1 — Flagship Showcase (Unfiltered 4-Card GSAP Stacked Depth Deck):** Always displays the 4 strongest flagship projects (`ALBA 34`, `KŌBŌ`, `Hộ chiếu Trải nghiệm Đồng Tháp`, `AniVSub`). Keeping Tier 1 fixed at 4 cards guarantees rock-solid GSAP ScrollTrigger + Lenis height calculations with zero layout jumps.
- **Tier 2 — Deployed Index & Category Filter (Interactive Hover-Preview List):** Sits directly below Tier 1 with animated filter pills:
  - **`more` (Default active tab — "Các dự án khác (4)" / "More Projects (4)"):** Shows the 4 non-flagship deployed projects (`PRM393 Exam Studio`, `Đồng Tháp Smart Travel`, `Raccoon.phim`, `Rimberio Coffee`) so initial page scroll has zero duplicate cards.
  - **`all` ("Tất cả (8)" / "All Deployed (8)"):** Lists all 8 deployed projects in the fast-scanning interactive index.
  - **`creative` ("Creative UI (4)"):** Filters across all 8 projects (`ALBA 34`, `KŌBŌ`, `Đồng Tháp Smart Travel`, `Rimberio Coffee`).
  - **`fullstack` ("Full-stack (3)"):** Filters across all 8 projects (`Hộ chiếu Trải nghiệm Đồng Tháp`, `AniVSub`, `Raccoon.phim` — which includes an Express + MongoDB architecture).
  - **`media-edtech` ("Media & EdTech (3)"):** Filters across all 8 projects (`AniVSub`, `PRM393 Exam Studio`, `Raccoon.phim`).
  - Every filter tab is guaranteed non-empty (3–8 items), and switching tabs never mutates the GSAP Flagship deck above it.

*(Note: each project's `categories` field is an array `ProjectCategory[]` so multi-disciplinary work like `AniVSub` and `Raccoon.phim` appears cleanly under both relevant tabs.)*

#### Tier 1 — Flagship Showcase (4 Projects — Stacked Depth Deck)
1. **ALBA 34 (`TheBuild`)**
   - **Category:** `creative` (*Creative Scrollytelling*)
   - **Live:** `https://thinh-raccoon-dev.github.io/TheBuild/`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/TheBuild`
   - **Stack:** `HTML5`, `CSS3`, `Vanilla JS (ES Modules)`, `Canvas 60fps`, `SVG`
   - **Highlights:** Interactive 34-floor architectural landing page with `object-fit: cover` coordinate locking, 60fps `lerp` floor sweep + rolling odometer, 6× zoom 2-mode Modal (3D clay model + 24FPS Ken Burns cinema), scroll-driven `clip-path` portal, and 640-day physics construction timeline.
2. **KŌBŌ Flagship Store (`KOBO`)**
   - **Category:** `creative` (*Creative E-Commerce*)
   - **Live:** `https://thinh-raccoon-dev.github.io/KOBO/`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/KOBO`
   - **Stack:** `HTML5`, `CSS3`, `Vanilla JS (ES Modules)`, `Canvas`, `SVG`
   - **Highlights:** Interactive 100vh minimalist craft flagship store featuring 6 object-fit-mapped showroom hotspots, SVG Quick-Shop HUD with top-down showroom map, 6× zoom 2-tab product modal (Material Anatomy + Lookbook Film), slide-over VND shopping bag, and 48-hour atelier crafting clock.
3. **Hộ chiếu Trải nghiệm Đồng Tháp (`DTST_Plan_3`)**
   - **Category:** `fullstack` (*Full-stack Web App*)
   - **Live:** `https://dtst-plan-3.vercel.app`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/DTST_Plan_3`
   - **Stack:** `React 19`, `Vite 8`, `TypeScript`, `Tailwind CSS 4`, `Zustand`, `Node.js`, `Express 5`, `MongoDB`, `QR Scanner`, `Recharts`
   - **Highlights:** Smart tourism & digital experience passport platform for Đồng Tháp: destination discovery, rule-based itinerary planner, QR check-in & badge collection, full admin dashboard (destinations, QR codes, challenges, banners, analytics), JWT HttpOnly auth, Vitest + Playwright test coverage.
4. **AniVSub**
   - **Category:** `fullstack` + `media-edtech` (*Full-stack Media Platform*)
   - **Live:** `https://anivsub.vercel.app`
   - **GitHub:** *(Local/Vercel private repo — omit GitHub button cleanly when `github` is undefined, show Live + Architecture details)*
   - **Stack:** `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS 4`, `MongoDB`, `NextAuth v5`, `HLS.js`, `AWS S3`, `Motion`
   - **Highlights:** High-definition Vietsub anime streaming platform with HLS adaptive playback, NextAuth v5 authentication, AWS S3 presigned media pipeline, MongoDB catalog management, and polished dark cinema UI.

#### Tier 2 — Deployed Archive & Interactive Index (4 Projects — Cursor-Follow Hover Preview List)
5. **PRM393 Exam Studio (`-nPRM393`)**
   - **Category:** `media-edtech` (*EdTech Web App*)
   - **Live:** `https://thinh-raccoon-dev.github.io/-nPRM393/`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/-nPRM393`
   - **Stack:** `JavaScript`, `HTML5`, `CSS3`, `Flutter & Dart Bank`
   - **Highlights:** 300-question English MCQ exam studio across 9 chapters for FPT University's PRM393 (Flutter & Dart), including 70 syntax-highlighted code-reading questions, 112 exam-trap filters, Practice mode with explanations, and SEB timed Exam mode (10-point scale + chapter accuracy breakdown).
6. **Đồng Tháp Smart Travel (`DTST_LandingPage`)**
   - **Category:** `creative` (*Product Landing Page*)
   - **Live:** `https://dtst-landing-page.vercel.app`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/DTST_LandingPage`
   - **Stack:** `React 19`, `Vite 8`, `Tailwind CSS 4`, `Lucide React`
   - **Highlights:** Product launch & beta-registration landing page for the GRC490 Dong Thap Smart Travel initiative with crisp storytelling sections and validated beta sign-up flow.
7. **Raccoon.phim (`Raccoon.phimV1.0.0`)**
   - **Category:** `media-edtech` + `fullstack` (*Media Streaming*)
   - **Live:** `https://raccoon-phim-v1-0-0.vercel.app`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/Raccoon.phimV1.0.0`
   - **Stack:** `Next.js`, `JavaScript`, `Express`, `MongoDB`, `OPhim API`
   - **Highlights:** Personal Vietsub HD movie streaming web app built with Next.js and OPhim API (with full-stack Express + MongoDB architecture branch), featuring search, genre browsing, and smooth playback.
8. **Rimberio Coffee (`RimberioCoffee`)**
   - **Category:** `creative` (*Landing Page*)
   - **Live:** `https://thinh-raccoon-dev.github.io/RimberioCoffee/`
   - **GitHub:** `https://github.com/thinh-raccoon-dev/RimberioCoffee`
   - **Stack:** `HTML5`, `CSS3`, `JavaScript`, `Responsive UI`
   - **Highlights:** Warm, responsive artisanal coffee brand landing page crafted for fast loading and clean mobile presentation on GitHub Pages.

**Project Detail Modal (`ProjectModal.tsx`):**
Clicking any project (from either Tier 1 or Tier 2) opens a sleek animated modal with full screenshot preview, problem/role/highlight breakdown (bilingual VI/EN), full tech stack pills, and direct **Mở trang Live** + **Xem GitHub** (when public) buttons.

### 7.5 Skills Workbench (Interactive Cross-Linked Stack)
Grouped cleanly into 4 real-world pillars matching his deployed work:
1. **Frontend & UI Engineering:** React 19, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS 4, HTML5 / CSS3
2. **Creative Motion & Visuals:** GSAP, Motion (Framer Motion), HTML5 Canvas, Interactive SVG, Lenis, Responsive UI
3. **Backend & Data:** Node.js, Express 5, MongoDB / Mongoose, NextAuth, REST API, AWS S3, Zod
4. **Workflow & Ecosystem:** Vite, Git / GitHub, Vercel & GitHub Pages, Figma, Vitest / Playwright, Flutter & Dart (Academic)

**Interactive Twist:** Clicking or hovering a skill highlights the matching deployed projects count & pills (e.g., clicking `React 19` lights up *Hộ chiếu Đồng Tháp*, *AniVSub*, *DTST Landing* with one-click jump to open them), giving recruiters concrete proof behind every claimed technology!

### 7.6 Freelance Services & Collaboration Process
3 crisp, realistic freelance offerings tailored to his proven deployed portfolio:
1. **Landing Page Sáng Tạo & Tương Tác** (*Interactive & Scrollytelling Landing Pages* — backed by `ALBA 34`, `KŌBŌ`, `Rimberio Coffee`)
2. **Ứng Dụng Web Full-stack & MVP** (*Full-stack Web Apps & MVPs* — backed by `Hộ chiếu Đồng Tháp`, `AniVSub`, `Raccoon.phim`)
3. **Nâng Cấp Giao Diện & Chuyển Động UI** (*UI Polish, Responsive & Motion Engineering*)

Followed by a compact **4-Step Interactive Workflow Stepper** (*01. Lắng nghe & Chốt scope → 02. Thiết kế & Prototype chuyển động → 03. Code chuẩn & Kiểm thử đa thiết bị → 04. Deploy Live & Bàn giao*). Clicking *"Đặt lịch trao đổi"* on any service smoothly scrolls to Contact and pre-selects that service intent.

---

## 8. Non-Repetitive Motion Choreography Plan

Every section owns a **distinct motion language** — no two consecutive sections share the same reveal mechanic:

| Section | Motion Signature | Engine | Mobile / Reduced-Motion Fallback |
|---|---|---|---|
| **Global Shell** | Striped Raccoon-Tail scroll progress bar + Lenis smooth scroll + subtle ambient cursor spotlight (desktop only) | Lenis + CSS/RAF | Native scroll; static thin progress bar on reduced-motion |
| **1. Hero** | Line-masked kinetic headline reveal + interactive 3D cursor-tilting Portrait card with specular rim + lightweight `<canvas>` nocturnal firefly/constellation particles | Motion + Canvas RAF | Static clean layout; canvas paused on reduced-motion; tilt disabled on touch |
| **2. About & Journey** | Scroll-scrubbed word-by-word illumination paragraph + self-drawing SVG timeline spine (`stroke-dashoffset`) whose milestone badges pop open sequentially as the line crosses them | GSAP ScrollTrigger | Full-opacity text + complete static timeline line |
| **3. Flagship Projects (4)** | Unfiltered 4-card stacked depth deck on scroll (incoming card smoothly layers over outgoing card with subtle scale & brightness depth compression) + real live screenshot zoom-on-hover | GSAP ScrollTrigger (desktop ≥ 1024px) | Clean vertical stacked cards with smooth clip-path image reveal on mobile/tablet |
| **4. Deployed Index & Filter** | Animated category filter bar (`layoutId` spring morphing pill: defaults to *More Projects (4)*, plus *All (8)*, *Creative UI*, *Full-stack*, *Media & EdTech*) + editorial index rows where hovering glides a physics-interpolated (`lerp`) floating screenshot card beside the pointer | Motion (`layoutId`, `useSpring`) | Expandable inline thumbnail preview card on tap/mobile |
| **5. Skills Workbench** | Interactive tactile skill chips with subtle magnetic pull + cross-highlight connection pulse linking skills to live projects (clicking a skill filters/reveals matching projects live) | Motion springs | Static accessible buttons with crisp ring highlight |
| **6. Services & Process** | Interactive horizontal workflow stepper with sliding paw/amber indicator & clip-path tab panel transition between steps | Motion (`AnimatePresence`) | Instant clean tab switching |
| **7. Contact Launchpad** | Peeking Vector Raccoon mascot over card top edge reacting with distinct expressions/speech bubbles per hovered channel + springy 1-click Copy checkmark toast | Motion + SVG | Static waving raccoon + crisp feedback toast |

---

## 9. Architecture & What's Left to the Builder

### Proposed Project Structure
```
Portfolio/
├── index.html                  # Fonts (Bricolage Grotesque, Be Vietnam Pro, JetBrains Mono), SEO meta, anti-FOUC theme script
├── vite.config.ts              # Vite + React + Tailwind v4 + base: './' for dual Vercel/GitHub Pages deploy
├── public/
│   └── images/
│       ├── raccoon-portrait.jpg
│       └── projects/           # Real captured screenshots of all 8 live deployed sites (.webp/.png)
├── src/
│   ├── main.tsx
│   ├── index.css               # Theme CSS custom properties (Nocturnal Dark & Daylight Light) + Tailwind v4
│   ├── App.tsx                 # Providers (Theme, Language, SmoothScroll) + section orchestration + ProjectModal
│   ├── context/
│   │   ├── ThemeContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data/
│   │   ├── profile.ts          # Personal info, 6 contact channels, social links, journey milestones
│   │   ├── projects.ts         # All 8 verified live projects (bilingual VI/EN fields, tier, category, stack, links)
│   │   ├── skills.ts           # 4 skill groups linked to project IDs
│   │   ├── services.ts         # 3 freelance services + 4 workflow steps
│   │   └── translations.ts     # Complete VI & EN UI copy
│   └── components/
│       ├── layout/
│       │   ├── Navbar.tsx
│       │   ├── RaccoonTailProgress.tsx
│       │   └── Footer.tsx
│       ├── mascot/
│       │   ├── RaccoonMascot.tsx       # Reusable SVG vector raccoon (cursor gaze, dark/light sunglasses, mood prop)
│       │   └── NocturnalCanvas.tsx     # Lightweight ambient particle/constellation canvas for Hero
│       ├── sections/
│       │   ├── Hero.tsx
│       │   ├── AboutJourney.tsx
│       │   ├── ProjectsShowcase.tsx    # Tier 1 Flagship Stack + Tier 2 Interactive Hover-Preview Index + Filters
│       │   ├── SkillsWorkbench.tsx
│       │   ├── ServicesWorkflow.tsx
│       │   └── ContactLaunchpad.tsx
│       └── ui/
│           ├── ProjectModal.tsx
│           └── Toast.tsx
└── docs/superpowers/specs/2026-11-29-raccoon-portfolio-design.md
```

### Explicitly Left to the Builder
- Exact package minor versions (`react`, `vite`, `@tailwindcss/vite`, `gsap`, `motion`, `lenis`, `lucide-react`).
- Exact SVG Bezier coordinates of the vector Raccoon mascot and striped tail pattern, provided it matches the dapper glasses-wearing raccoon motif and remains crisp at all sizes.
- Exact GSAP ScrollTrigger start/end offsets and spring stiffness/damping constants, tuned via real browser visual verification at desktop (`1440×900`) and mobile (`390×844`).
- Exact screenshot capture method for the 8 live websites (e.g., temporary Playwright/headless browser script or Puppeteer/Edge headless capture during implementation — deleted/kept outside `src/` as needed — with graceful custom fallback only if an external host temporarily times out during capture).
- Favicon SVG (mini raccoon head) and Open Graph meta tags.

### Verification Criteria Before Shipping
1. `npm run build` and `tsc --noEmit` succeed with zero TypeScript or Vite errors.
2. Live browser inspection across **Desktop (1440×900)** and **Mobile (390×844)** in both **Dark Mode** and **Light Mode**, and both **Vietnamese** and **English**:
   - Zero console errors or 404 image assets (all 8 real project screenshots + hero raccoon portrait render cleanly).
   - Every section's signature motion functions smoothly without layout overlap, horizontal overflow, or scroll trapping.
   - All 6 contact channels (`thinh.raccoon@gmail.com`, `0559642921`, `0775068754`, Facebook, Zalo, Telegram, GitHub) open the exact right target or copy accurately with toast feedback.
   - All 8 live project links and GitHub links match the verified URLs in Section 7.4.
