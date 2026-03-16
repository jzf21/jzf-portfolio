# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page portfolio for Jozef Neelamkavil with a neo-skeuomorphic OS desktop aesthetic using Next.js + Tailwind CSS.

**Architecture:** Single page with three-column layout (sticky sidebar, scrollable content, right placeholder). All sections are OS-style floating windows rendered as React components. A reusable `OSWindow` component wraps each section. Sidebar tracks active section via Intersection Observer.

**Tech Stack:** Next.js 16 (App Router), Tailwind CSS v4, TypeScript. No additional dependencies.

**Spec:** `docs/superpowers/specs/2026-03-16-portfolio-design.md`

---

## Chunk 1: Foundation & Shared Components

### Task 1: Set up globals.css, layout.tsx, and design tokens

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace globals.css with portfolio design tokens and noise overlay**

```css
@import "tailwindcss";

:root {
  --background: #d4c5a9;
  --foreground: #2d2d2d;
  --surface: #faf8f5;
  --surface-hover: #f0ede8;
  --border: #e0dbd3;
  --text-primary: #1a1a2e;
  --text-secondary: #555555;
  --text-muted: #999999;
  --accent: #f5a623;
  --accent-shadow: rgba(245, 166, 35, 0.3);
  --dot-red: #ff5f57;
  --dot-yellow: #ffbd2e;
  --dot-green: #28c840;
  --titlebar-start: #f5f3ef;
  --titlebar-end: #ebe8e2;
  --section-label: #b0a890;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-surface-hover: var(--surface-hover);
  --color-border: var(--border);
  --color-text-primary: var(--text-primary);
  --color-text-secondary: var(--text-secondary);
  --color-text-muted: var(--text-muted);
  --color-accent: var(--accent);
  --color-accent-shadow: var(--accent-shadow);
  --color-dot-red: var(--dot-red);
  --color-dot-yellow: var(--dot-yellow);
  --color-dot-green: var(--dot-green);
  --color-titlebar-start: var(--titlebar-start);
  --color-titlebar-end: var(--titlebar-end);
  --color-section-label: var(--section-label);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), system-ui, sans-serif;
}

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

- [ ] **Step 2: Update layout.tsx with portfolio metadata**

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jozef Neelamkavil — Full Stack Engineer",
  description:
    "Full stack engineer building high-performance analytical systems with Go, ClickHouse, React, and Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify dev server runs**

Run: `cd /Users/actio/codebase/portfolio && npm run dev`
Open browser, confirm sand-colored background with noise overlay renders.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: set up design tokens, noise overlay, and metadata"
```

---

### Task 2: Create OSWindow reusable component

**Files:**
- Create: `components/OSWindow.tsx`

- [ ] **Step 1: Create the OSWindow component**

```tsx
interface OSWindowProps {
  title: string;
  sectionId: string;
  sectionLabel: string;
  children: React.ReactNode;
}

export default function OSWindow({
  title,
  sectionId,
  sectionLabel,
  children,
}: OSWindowProps) {
  return (
    <section id={sectionId} className="mb-7">
      <div className="text-[10px] uppercase tracking-[2px] font-bold text-section-label mb-3">
        {sectionLabel}
      </div>
      <div className="bg-surface rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] overflow-hidden">
        <div className="bg-gradient-to-b from-titlebar-start to-titlebar-end px-4 py-2.5 flex items-center gap-2 border-b border-border text-[13px] font-semibold text-text-secondary">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-dot-red border border-black/10" />
            <div className="w-3 h-3 rounded-full bg-dot-yellow border border-black/10" />
            <div className="w-3 h-3 rounded-full bg-dot-green border border-black/10" />
          </div>
          <span>{title}</span>
        </div>
        <div className="p-7">{children}</div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/OSWindow.tsx
git commit -m "feat: add reusable OSWindow component"
```

---

### Task 3: Create TopNav component

**Files:**
- Create: `components/TopNav.tsx`

- [ ] **Step 1: Create TopNav with nav links, decorative icons, Hire Me button, and avatar**

```tsx
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "About Me", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function TopNav() {
  return (
    <nav className="bg-surface border-b border-border px-6 h-[52px] flex items-center justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)] sticky top-0 z-50">
      <div className="flex gap-7 text-sm font-medium text-text-secondary max-md:hidden">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:text-text-primary transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4 text-sm">
        {/* Search icon - decorative */}
        <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center cursor-default max-md:hidden">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </div>

        {/* Bell icon - decorative */}
        <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center cursor-default max-md:hidden">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
        </div>

        {/* Notification badge - decorative */}
        <span className="bg-[#e94560] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold max-md:hidden">
          1
        </span>

        {/* Hire Me button */}
        <a
          href="#contact"
          className="bg-accent text-white px-5 py-2 rounded-lg font-semibold text-sm shadow-[0_2px_8px_var(--accent-shadow)] hover:brightness-110 transition"
        >
          Hire Me
        </a>

        {/* Avatar - decorative */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white text-xs font-bold max-md:hidden">
          JN
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/TopNav.tsx
git commit -m "feat: add TopNav component with nav links and decorative icons"
```

---

### Task 4: Create Sidebar component

**Files:**
- Create: `components/Sidebar.tsx`

This component uses Intersection Observer for scroll-spy, so it needs `"use client"`.

- [ ] **Step 1: Create Sidebar with file browser items and scroll-spy**

```tsx
"use client";

import { useEffect, useState } from "react";

interface SidebarItem {
  icon: string;
  iconBg: string;
  filename: string;
  href?: string;
  download?: boolean;
  decorative?: boolean;
  hasThumb?: boolean;
}

const sidebarItems: SidebarItem[] = [
  { icon: "👤", iconBg: "bg-blue-50", filename: "profile.md", href: "#hero" },
  { icon: "🏷️", iconBg: "bg-amber-50", filename: "rates.json", decorative: true },
  { icon: "🤝", iconBg: "bg-green-50", filename: "clients.md", decorative: true },
  { icon: "🎬", iconBg: "bg-pink-50", filename: "my_work_reel.mp4", href: "#projects", hasThumb: true },
  { icon: "📚", iconBg: "bg-purple-50", filename: "technical_docs/", decorative: true },
  { icon: "💬", iconBg: "bg-teal-50", filename: "contact_form.html", href: "#contact" },
  { icon: "❓", iconBg: "bg-orange-50", filename: "ask_a_question.html", href: "#contact" },
  { icon: "⬇️", iconBg: "bg-indigo-50", filename: "download_cv.pdf", href: "/resume.pdf", download: true },
  { icon: "⚙️", iconBg: "bg-gray-100", filename: "portfolio_settings.sys", decorative: true },
];

const sectionIds = ["hero", "experience", "projects", "skills", "contact"];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const isActive = (href?: string) => {
    if (!href || !href.startsWith("#")) return false;
    return href.slice(1) === activeSection;
  };

  return (
    <aside className="w-[220px] bg-surface border-r border-border py-4 flex-shrink-0 sticky top-[52px] h-[calc(100vh-52px)] overflow-y-auto max-md:hidden">
      <div className="text-[10px] uppercase tracking-wider text-text-muted font-semibold px-4 mb-2">
        Files
      </div>

      {sidebarItems.map((item) => {
        const active = isActive(item.href);
        const Tag = item.href ? "a" : "div";
        const linkProps = item.href
          ? item.download
            ? { href: item.href, download: true }
            : { href: item.href }
          : {};

        return (
          <Tag
            key={item.filename}
            {...linkProps}
            className={`flex items-center gap-2.5 px-4 py-2 text-[13px] transition-colors ${
              item.decorative
                ? "cursor-default text-[#bbb]"
                : `cursor-pointer hover:bg-surface-hover ${
                    active
                      ? "border-l-2 border-accent text-text-primary font-medium"
                      : "text-text-secondary"
                  }`
            }`}
          >
            <div
              className={`w-7 h-7 rounded-md flex items-center justify-center text-[15px] flex-shrink-0 ${item.iconBg}`}
            >
              {item.icon}
            </div>
            <div>
              <span className="font-mono text-xs">{item.filename}</span>
              {item.hasThumb && (
                <div className="mt-1 w-10 h-7 bg-[#1a1a2e] border-2 border-[#e94560] rounded text-[8px] text-[#e94560] font-bold flex items-center justify-center">
                  REEL
                </div>
              )}
            </div>
          </Tag>
        );
      })}

      <div className="h-px bg-border mx-4 my-3" />

      {/* Dark mode toggle - decorative for v1 */}
      <div className="flex items-center gap-2 px-4 py-2 text-xs text-text-muted">
        <div className="w-9 h-5 bg-[#ccc] rounded-full relative cursor-default">
          <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm" />
        </div>
        <span>Dark mode</span>
      </div>
    </aside>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/Sidebar.tsx
git commit -m "feat: add Sidebar component with file browser and scroll-spy"
```

---

## Chunk 2: Content Sections

### Task 5: Create HeroSection

**Files:**
- Create: `components/HeroSection.tsx`

- [ ] **Step 1: Create HeroSection component**

```tsx
import OSWindow from "./OSWindow";

export default function HeroSection() {
  return (
    <OSWindow title="portfolio.exe — Jozef Neelamkavil" sectionId="hero" sectionLabel="// welcome">
      <div className="text-sm text-text-muted mb-1">👋 Hey there, I&apos;m</div>
      <h1 className="text-3xl font-extrabold text-text-primary mb-1.5">
        Jozef Antony Neelamkavil
      </h1>
      <p className="text-lg text-text-secondary mb-4">Full Stack Engineer</p>
      <p className="text-sm text-text-muted leading-relaxed mb-5 max-w-lg">
        I build high-performance analytical systems and web applications.
        Currently at View26 GmbH, migrating databases and parallelizing queries
        with Go. I love working with ClickHouse, React, and everything in between.
      </p>
      <div className="flex gap-3">
        <a
          href="#projects"
          className="bg-accent text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-[0_2px_8px_var(--accent-shadow)] hover:brightness-110 transition"
        >
          View Projects
        </a>
        <a
          href="/resume.pdf"
          download
          className="bg-surface-hover text-text-secondary border border-border px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-border transition"
        >
          Download CV
        </a>
      </div>
    </OSWindow>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/HeroSection.tsx
git commit -m "feat: add HeroSection component"
```

---

### Task 6: Create ExperienceSection

**Files:**
- Create: `components/ExperienceSection.tsx`

- [ ] **Step 1: Create ExperienceSection component**

```tsx
import OSWindow from "./OSWindow";

const experiences = [
  {
    role: "Full Stack Engineer",
    date: "Aug 2024 – Present",
    company: "View26 GmbH",
    location: "Remote",
    bullets: [
      "Designed ClickHouse schema for Charts & Reports, enabling high-performance analytical queries",
      "Led MongoDB → ClickHouse migration, reducing query times ~70%",
      "Parallelized query building with Go routines, eliminating sequential bottlenecks",
      "Migrated Atlassian Connect codebase to Forge remote",
    ],
  },
  {
    role: "Backend Developer Intern",
    date: "May 2024 – Sep 2024",
    company: "Mantis Tech",
    location: "Remote",
    bullets: [
      "Built staging database system with daily migration of recent data changes",
      "Optimized SQL queries to store only 6 months of data, reducing storage overhead",
      "Automated data synchronization processes for improved operational efficiency",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <OSWindow title="work_history.log" sectionId="experience" sectionLabel="// experience">
      {experiences.map((exp, i) => (
        <div
          key={exp.company}
          className={`${i < experiences.length - 1 ? "mb-5 pb-5 border-b border-border" : ""}`}
        >
          <div className="flex justify-between items-baseline mb-1">
            <span className="font-bold text-[15px] text-text-primary">{exp.role}</span>
            <span className="text-xs text-text-muted font-mono">{exp.date}</span>
          </div>
          <div className="text-[13px] text-accent font-semibold mb-2">
            {exp.company} · {exp.location}
          </div>
          <ul className="text-[13px] text-text-secondary leading-7 pl-4 list-disc">
            {exp.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </OSWindow>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ExperienceSection.tsx
git commit -m "feat: add ExperienceSection component"
```

---

### Task 7: Create ProjectsSection

**Files:**
- Create: `components/ProjectsSection.tsx`

- [ ] **Step 1: Create ProjectsSection component**

```tsx
import OSWindow from "./OSWindow";

const projects = [
  {
    name: "WayFinder",
    tech: "Next.js · Express · PostgreSQL · Chrome API",
    desc: "Chrome extension for visually impaired users to navigate the web using speech-to-text prompts",
  },
  {
    name: "Voya",
    tech: "FastAPI · React.js · Supabase · Nebius API",
    desc: "AI-powered travel agent that plans budget trips with flight & hotel links",
  },
  {
    name: "ClickHouse Query Analytics",
    tech: "Next.js · React · Go · ClickHouse",
    desc: "Monitoring tool for query logs, resource utilization, and insertion tracking",
  },
];

export default function ProjectsSection() {
  return (
    <OSWindow title="~/projects/" sectionId="projects" sectionLabel="// projects">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.name}
            className="bg-[#f5f3ef] border border-border rounded-lg p-4"
          >
            <div className="font-bold text-sm text-text-primary mb-1">
              {project.name}
            </div>
            <div className="text-[11px] text-accent font-mono mb-2">
              {project.tech}
            </div>
            <div className="text-xs text-text-muted leading-relaxed">
              {project.desc}
            </div>
          </div>
        ))}
        <a
          href="https://github.com/jzf21"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-dashed border-border rounded-lg p-4 flex items-center justify-center text-text-muted text-sm hover:bg-surface-hover transition"
        >
          + More projects
        </a>
      </div>
    </OSWindow>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ProjectsSection.tsx
git commit -m "feat: add ProjectsSection component"
```

---

### Task 8: Create SkillsSection

**Files:**
- Create: `components/SkillsSection.tsx`

- [ ] **Step 1: Create SkillsSection component**

```tsx
import OSWindow from "./OSWindow";

const skillCategories = [
  {
    label: "Languages",
    skills: ["Go", "JavaScript", "TypeScript", "Python", "C", "SQL"],
  },
  {
    label: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Node.js", "Express", "FastAPI", "TailwindCSS"],
  },
  {
    label: "Databases",
    skills: ["ClickHouse", "PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    label: "Tools & Technologies",
    skills: ["Git", "Docker", "Linux", "NGINX", "Azure"],
  },
];

export default function SkillsSection() {
  return (
    <OSWindow title="tech_stack.config" sectionId="skills" sectionLabel="// skills">
      {skillCategories.map((cat) => (
        <div key={cat.label} className="mb-4 last:mb-0">
          <div className="text-[11px] uppercase tracking-wider text-text-muted font-semibold mb-2">
            {cat.label}
          </div>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <span
                key={skill}
                className="bg-surface-hover border border-border px-3.5 py-1.5 rounded-md text-xs text-text-secondary font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </OSWindow>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/SkillsSection.tsx
git commit -m "feat: add SkillsSection component"
```

---

### Task 9: Create ContactSection

**Files:**
- Create: `components/ContactSection.tsx`

- [ ] **Step 1: Create ContactSection component**

```tsx
import OSWindow from "./OSWindow";

export default function ContactSection() {
  return (
    <OSWindow title="contact_form.html" sectionId="contact" sectionLabel="// contact">
      <div className="text-center py-6">
        <div className="text-2xl mb-2">📧</div>
        <h2 className="text-lg font-bold text-text-primary mb-1">
          Let&apos;s work together
        </h2>
        <p className="text-sm text-text-muted mb-5">
          jozefneelamkavil2003@gmail.com
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a
            href="mailto:jozefneelamkavil2003@gmail.com"
            className="bg-accent text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-[0_2px_8px_var(--accent-shadow)] hover:brightness-110 transition"
          >
            Send Email
          </a>
          <a
            href="https://linkedin.com/in/jozef-neelamkavil"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-hover text-text-secondary border border-border px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-border transition"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/jzf21"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-hover text-text-secondary border border-border px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-border transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </OSWindow>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ContactSection.tsx
git commit -m "feat: add ContactSection component"
```

---

## Chunk 3: Page Assembly & Verification

### Task 10: Assemble page.tsx with all components

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace page.tsx with full layout**

```tsx
import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <TopNav />
      <div className="flex min-h-[calc(100vh-52px)]">
        <Sidebar />
        <main className="flex-1 p-8 max-w-[900px]">
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        {/* Right area - placeholder for future isometric illustration */}
        <aside className="w-[300px] flex-shrink-0 p-8 flex items-start justify-center max-[1100px]:hidden">
          <div className="w-[260px] h-[350px] border-2 border-dashed border-[#c0b89a] rounded-xl flex flex-col items-center justify-center text-[#a09880] text-[13px] text-center p-5 bg-white/30">
            <span className="text-2xl mb-2">🎨</span>
            <span>Isometric illustration</span>
            <span>goes here later</span>
          </div>
        </aside>
      </div>
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble portfolio page with all sections"
```

---

### Task 11: Visual verification and build check

- [ ] **Step 1: Run dev server and visually verify**

Run: `cd /Users/actio/codebase/portfolio && npm run dev`

Verify in browser:
- Sand-colored background with noise overlay
- Sticky top nav with links and Hire Me button
- Left sidebar with file items and scroll-spy highlighting
- Hero, Experience, Projects, Skills, Contact windows render correctly
- Smooth scrolling between sections when clicking nav/sidebar links
- Responsive: sidebar hides < 768px, right area hides < 1100px

- [ ] **Step 2: Clean up boilerplate assets and add resume placeholder**

Run: `rm /Users/actio/codebase/portfolio/public/file.svg /Users/actio/codebase/portfolio/public/globe.svg /Users/actio/codebase/portfolio/public/next.svg /Users/actio/codebase/portfolio/public/vercel.svg /Users/actio/codebase/portfolio/public/window.svg`

Note: `/public/resume.pdf` must be provided by the user. The "Download CV" links will 404 until the user places their resume PDF at `public/resume.pdf`.

- [ ] **Step 3: Run production build to catch errors**

Run: `cd /Users/actio/codebase/portfolio && npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 4: Fix any issues found, commit final state**

```bash
git add -A
git commit -m "fix: address build/visual issues from verification"
```

(Skip this commit if no issues were found.)
