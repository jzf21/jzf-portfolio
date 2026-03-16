# Portfolio Website — Design Spec

## Overview

A single-page portfolio for Jozef Antony Neelamkavil built with Next.js + Tailwind CSS. The design uses a **neo-skeuomorphic OS desktop aesthetic** inspired by PostHog's website — a custom web-based operating system UI with a grainy sand-textured background, file browser sidebar, floating windows, and playful retro-tech nostalgia.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Icons:** Inline SVGs for nav icons (search, bell). Emoji characters for sidebar file icons.
- **No additional dependencies** — pure CSS/Tailwind for all skeuomorphic effects

## Layout Structure

Three-column layout with sticky top nav:

```
┌─────────────────────────────────────────────────┐
│  Top Nav Bar (sticky)                           │
├──────────┬────────────────────────┬─────────────┤
│  Left    │  Central Content       │  Right      │
│  Sidebar │  (scrollable windows)  │  Area       │
│  (sticky)│                        │  (illust.)  │
│          │                        │             │
└──────────┴────────────────────────┴─────────────┘
```

### Background

Vintage dithered grainy sand texture (`#d4c5a9` base) with a subtle SVG noise overlay. Warm, nostalgic feel.

**Noise technique:** Use a CSS `::after` pseudo-element on the body with an inline SVG `feTurbulence` filter:
```css
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.06;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

### Top Navigation Bar

- **Background:** Light cream (`#faf8f5`) with subtle bottom border
- **Left side:** Text navigation links — Home, Projects, About Me, Experience, Contact
  - Links scroll to corresponding sections via anchor `id` attributes with `scroll-behavior: smooth`
  - Section IDs: `#hero`, `#experience`, `#projects`, `#skills`, `#contact`
- **Right side:** Search icon (decorative, no action), notification bell icon (decorative, no action), notification badge ("1", decorative), **"Hire Me" orange button** (`#f5a623`, rounded, with shadow — scrolls to contact section), user avatar circle (decorative, uses initials "JN" on gradient background)
- **Behavior:** Sticky at top, z-index above all content

### Left Sidebar — File Browser

- **Width:** 220px, sticky below the nav bar
- **Background:** Light cream matching nav
- **Contains file items** with colored icon backgrounds and monospace filenames:
  - 👤 `profile.md` — scrolls to `#hero`
  - 🏷️ `rates.json` — decorative (no action in v1)
  - 🤝 `clients.md` — decorative (no action in v1)
  - 🎬 `my_work_reel.mp4` — with small red-bordered thumbnail, scrolls to `#projects`
  - 📚 `technical_docs/` — decorative (no action in v1)
  - 💬 `contact_form.html` — scrolls to `#contact`
  - ❓ `ask_a_question.html` — scrolls to `#contact`
  - ⬇️ `download_cv.pdf` — triggers PDF download from `/public/resume.pdf`
  - ⚙️ `portfolio_settings.sys` — decorative (no action in v1)
- **Bottom:** Dark mode toggle switch
- **Responsive:** Hidden on mobile (< 768px)

### Central Content Area

- **Max width:** ~900px, padded
- **Each section** is an OS-style floating window with:
  - Title bar with red/yellow/green dots and a filename label
  - Rounded corners (12px), cream background, layered box-shadows for depth
  - Content body inside
- **Section labels** above each window: `// welcome`, `// experience`, etc. — small uppercase, muted color

### Right Area

- **Width:** 300px, placeholder for future isometric illustration
- **Responsive:** Hidden on screens < 1100px

## Content Sections (Top to Bottom)

### 1. Hero Window — `portfolio.exe`

- Greeting: "Hey there, I'm"
- Name: **Jozef Antony Neelamkavil** (large, bold)
- Role: "Full Stack Engineer"
- Short description paragraph about building high-performance analytical systems
- Two CTA buttons:
  - **"View Projects"** — orange primary button, scrolls to projects
  - **"Download CV"** — secondary button, triggers PDF download

### 2. Experience Window — `work_history.log`

- Each role as an item with:
  - Role title (bold) + date range (monospace, right-aligned)
  - Company name in orange
  - Bullet list of achievements
- **View26 GmbH** — Full Stack Engineer, Aug 2024 – Present
  - ClickHouse schema design, MongoDB migration (70% query time reduction), Go routines parallelization, Forge remote migration
- **Mantis Tech** — Backend Developer Intern, May 2024 – Sep 2024
  - Staging database system, SQL optimization, data sync automation

### 3. Projects Window — `~/projects/`

- 2-column grid of project cards
- Each card: flat style with light background (`#f5f3ef`), 1px border (`#e0dbd3`), 8px radius, 16px padding. Contains: project name (bold), tech stack (monospace, orange), short description.
- **WayFinder** — Next.js, Express, PostgreSQL, Chrome Extension API
- **Voya** — FastAPI, React.js, Supabase, Nebius API
- **ClickHouse Query Analytics** — Next.js, React, Go, ClickHouse
- A "+ More projects" dashed border card (decorative, links to GitHub profile)

### 4. Skills Window — `tech_stack.config`

- Grouped by category with uppercase labels:
  - **Languages:** Go, JavaScript, TypeScript, Python, C, SQL
  - **Frameworks & Libraries:** React, Next.js, Node.js, Express, FastAPI, TailwindCSS
  - **Databases:** ClickHouse, PostgreSQL, MongoDB, Supabase
  - **Tools & Technologies:** Git, Docker, Linux, NGINX, Azure
- Each skill as a rounded tag/chip with light background and border

### 5. Contact Window — `contact_form.html`

- Centered layout with email icon
- "Let's work together" heading
- Email address displayed
- Three buttons:
  - **"Send Email"** — primary orange style, opens `mailto:jozefneelamkavil2003@gmail.com`
  - **"LinkedIn"** — secondary style, opens LinkedIn profile in new tab
  - **"GitHub"** — secondary style, opens GitHub profile in new tab

## Visual Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#d4c5a9` + SVG noise | Page background |
| Surface | `#faf8f5` | Windows, nav, sidebar |
| Surface hover | `#f0ede8` | Sidebar items, buttons |
| Border | `#e0dbd3` | Window borders, dividers |
| Text primary | `#1a1a2e` | Headings, names |
| Text secondary | `#555` | Body text, labels |
| Text muted | `#999` | Dates, descriptions |
| Accent | `#f5a623` | Hire Me button, company names, primary CTAs |
| Accent shadow | `rgba(245,166,35,0.3)` | Button glow |
| Dot red | `#ff5f57` | Window close |
| Dot yellow | `#ffbd2e` | Window minimize |
| Dot green | `#28c840` | Window maximize |
| Titlebar gradient start | `#f5f3ef` | Window title bar top |
| Titlebar gradient end | `#ebe8e2` | Window title bar bottom |
| Section label | 10px uppercase, letter-spacing 2px, `#b0a890`, font-weight 700 | `// section` labels |
| Font body | Geist (already in project via `next/font`), fallback `system-ui, sans-serif` | All body text |
| Font mono | Geist Mono (already in project via `next/font`), fallback `monospace` | Filenames, tech stack, dates |

## Window Component Spec

```
┌────────────────────────────────────┐
│ 🔴 🟡 🟢  window-title.ext        │  ← title bar, gradient bg
├────────────────────────────────────┤
│                                    │
│  Content body                      │  ← padding: 28px
│                                    │
└────────────────────────────────────┘
```

- Border radius: 12px
- Box shadow: `0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)`
- Title bar: gradient from `#f5f3ef` to `#ebe8e2`, 1px bottom border
- Margin between windows: 28px

## Responsive Behavior

| Breakpoint | Changes |
|------------|---------|
| > 1100px | Full 3-column layout |
| 768px–1100px | Right illustration area hidden, 2-column (sidebar + content) |
| < 768px | Sidebar hidden, single column, content full width, nav links hidden (just logo + Hire Me button remain) |

## Dark Mode (Future)

Toggle in sidebar switches theme. Not in initial build — structure should support it via CSS variables or Tailwind dark mode classes so it can be added later.

## Metadata

- **Title:** "Jozef Neelamkavil — Full Stack Engineer"
- **Description:** "Full stack engineer building high-performance analytical systems with Go, ClickHouse, React, and Next.js."
- **OG Image:** Out of scope for v1 (use default Next.js behavior)

## Assets

- **Resume PDF:** Place at `/public/resume.pdf` — used by "Download CV" button and sidebar `download_cv.pdf` item. User will provide the file.

## Sidebar Interaction States

- **Default:** Light background, muted text
- **Hover:** `#f0ede8` background
- **Active (current section in view):** Slightly bolder text, left border accent (`#f5a623`, 2px). Track active section via scroll position using Intersection Observer.
- **Decorative items** (rates.json, clients.md, etc.): Show `cursor: default`, no hover highlight change, slightly more muted text (`#bbb`) to indicate non-interactive

## File Structure

```
app/
  layout.tsx          — root layout, Geist fonts, metadata
  page.tsx            — main page, imports all sections
  globals.css         — Tailwind imports, noise texture overlay, smooth scroll
components/
  TopNav.tsx          — sticky navigation bar
  Sidebar.tsx         — file browser sidebar with scroll-spy active states
  OSWindow.tsx        — reusable window component (title bar + body)
  HeroSection.tsx     — hero/intro content
  ExperienceSection.tsx
  ProjectsSection.tsx
  SkillsSection.tsx
  ContactSection.tsx
public/
  resume.pdf          — CV download (user-provided)
```

## Out of Scope (Future)

- Isometric illustration (right area)
- Dark mode implementation
- Blog window/page
- Sidebar file interactions (rates.json, clients.md, settings)
- Animations/transitions on scroll
- Mobile hamburger menu (basic responsive hiding for now)
