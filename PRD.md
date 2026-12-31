# Product Requirements Document (PRD): Personal Website Portfolio

**Owner:** Herman (Frontend Web Developer)

**Tech Stack:** Next.js (App Router), Tailwind CSS, Motion (`motion/react`)

**Status:** Draft

**Date:** December 31, 2026

---

## 1. Purpose & Objectives

The goal of this portfolio is to serve as a high-converting digital resume and project showcase tailored specifically to land frontend development roles and freelance contracts.

* **Target Audience:**
* **Recruiters & HRD:** Need fast scannability, clear career progression, core tech stack visibility, and frictionless access to a downloadable CV.
* **Freelance Clients:** Need proof of execution (live demos, case studies, UI polish) and an easy way to reach out for inquiries.


* **Primary Call to Action (CTA):** **Download CV** (prominently placed in the Hero section, optionally mirrored in the About or Contact section; serves a static PDF directly from `/public/cv-herman.pdf`).

---

## 2. Content Architecture & Sitemap

### Sticky Glassmorphic Navbar

* **Left:** Logo / Username (`herman.` or personal monogram) → links directly to Home (`/#top` or `/`).
* **Center:** Menu navigation links with smooth scroll / active section highlighting:
* `About` (`#about`)
* `Projects` (`#projects`)
* `Skills` (`#skills`)
* `Experience` (`#experience`)
* `Contact` (`#contact`)


* **Right:** Dark / Light mode theme toggle (persisted in `localStorage` via `next-themes` or custom theme provider).

### Page Sections (Single-Page Flow)

1. **Hero:** Name, role (`Frontend Web Developer`), brief value proposition, primary **Download CV** button, secondary **View Projects** link.
2. **About:** Concise bio focused on frontend engineering philosophy, UI craftsmanship, and availability for full-time or freelance work.
3. **Projects:** Grid of featured projects with glassmorphic cards, tech stack tags, live demo link, and GitHub repo link.
4. **Skills:** Categorized technical capabilities (Core Frontend, Styling & Motion, Tooling & Ecosystem).
5. **Experience:** Chronological timeline of work history, freelance projects, or key milestones with measurable impact.
6. **Contact:** Direct email copy/mailto, social links (GitHub, LinkedIn), and optional lightweight inquiry CTA.

---

## 3. Data Schema & Separation of Concerns

All content must be strictly decoupled from UI components. Components only consume typed data imported from a dedicated `/data` directory so updating copy, adding a project, or swapping the CV link never requires editing JSX.

### Recommended Folder Structure

```text
src/
├── app/
│   ├── layout.tsx          # Fonts, ThemeProvider, metadata
│   ├── globals.css         # Tailwind @theme tokens & glass utilities
│   └── page.tsx            # Section composition
├── components/
│   ├── layout/             # Navbar, Footer, ThemeToggle
│   ├── sections/           # Hero, About, Projects, Skills, Experience, Contact
│   └── ui/                 # GlassCard, Button, SectionHeading, MotionWrapper
├── data/
│   ├── site.ts             # Profile, nav links, socials, CV path
│   ├── projects.ts         # Project items
│   ├── skills.ts           # Categorized skills
│   └── experience.ts       # Work history items
└── types/
    └── content.ts          # TypeScript interfaces

```

### TypeScript Interfaces (`src/types/content.ts`)

```ts
export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  username: string;
  role: string;
  tagline: string;
  about: string[];
  email: string;
  cvUrl: string;
  navItems: NavItem[];
  socials: { label: string; url: string; icon: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  items: { name: string; level?: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
}

```

---

## 4. Design System

### Visual Style: Glassmorphism

* Layered translucent surfaces floating over subtle radial green/neutral ambient gradients.
* **Light Mode Surface:** `bg-white/60 backdrop-blur-md border border-[#457A4C]/15 shadow-sm`
* **Dark Mode Surface:** `bg-zinc-950/60 backdrop-blur-md border border-[#93D486]/15 shadow-lg`
* Navbar uses higher blur (`backdrop-blur-lg`) to remain legible while scrolling over content.

### Color Palette

| Token | Hex | Role |
| --- | --- | --- |
| **Primary Deep** | `#457A4C` | Primary CTA fill (light mode), strong borders, active states |
| **Secondary Mid** | `#64B37C` | Hover states, icon accents, gradient stops |
| **Accent Bright** | `#93D486` | Dark mode primary accent, highlights, subtle glow orbs |
| **Surface Tint** | `#DCEFC4` | Soft light-mode badge backgrounds, hover tints, muted highlights |

*Neutrals:* Pair the green palette with crisp off-white (`#F8FAF8`) for light-mode canvas and deep charcoal (`#0A0F0B`) for dark-mode canvas so green tints stay balanced and text contrast stays WCAG AA compliant.

### Typography (via `next/font/google`)

| Role | Font Family | CSS Variable | Usage |
| --- | --- | --- | --- |
| **Title / Display** | `Space Grotesk` | `--font-space-grotesk` | Headings (`h1`–`h3`), Navbar logo |
| **Body** | `Plus Jakarta Sans` | `--font-plus-jakarta` | Paragraphs, descriptions, UI labels |
| **Accent / Mono** | `JetBrains Mono` | `--font-jetbrains-mono` | Tech tags, section indices (`01.`), dates, buttons/code accents |

### Animation System (Motion / `motion.dev`)

* **Library:** `motion` (`motion/react`).
* **Principles:** Fast, crisp, non-blocking animations using `transform` and `opacity` only.
* **Core Interactions:**
* **Page Entrance:** Subtle fade-up (`y: 16 -> 0`, `opacity: 0 -> 1`) on Hero elements with light stagger.
* **Scroll Reveal:** Reusable `<MotionWrapper>` using `whileInView` with `viewport={{ once: true, amount: "some" }}`.
* **Navbar Indicator:** Shared `layoutId` pill/underline following the active navigation item.
* **Theme Toggle:** Smooth icon rotation/crossfade.
* **Card Hover:** Gentle lift (`y: -4`) and border tint shift on project cards.
* **Accessibility:** Wrap the app in `<MotionConfig reducedMotion="user">`.



---

## 5. Non-Functional Requirements & Acceptance Criteria

* **Performance:** Lighthouse Performance, Accessibility, and Best Practices scores ≥ 95 on desktop and mobile.
* **Responsiveness:** Seamless layout from `320px` mobile (collapsible hamburger/drawer menu) to `1440px+` desktop.
* **SEO:** Open Graph metadata, semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), and dynamic sitemap.
* **Acceptance Criteria:**
1. Clicking the logo/username navigates back to the top/home view from anywhere.
2. Clicking any navbar menu item smoothly scrolls to the corresponding section.
3. Theme toggle switches between light and dark modes immediately without flash of unstyled content (FOUC).
4. Clicking **Download CV** triggers a direct download or opens the latest PDF CV cleanly.
5. Adding a new entry to `src/data/projects.ts` automatically renders a new glassmorphic card with Motion animations and zero component changes.