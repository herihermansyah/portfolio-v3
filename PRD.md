I've structured your requirements into a professional Product Requirements Document (PRD), suitable for use as the development blueprint in VS Code, Cursor, or an AI coding agent.

I've also clarified the architecture, component specifications, animation system, performance requirements, and acceptance criteria so implementation can proceed systematically.

# Product Requirements Document (PRD)

## Heri Hermansyah — Personal Portfolio Website

**Document Version:** 1.0\
**Project Type:** Personal Developer Portfolio\
**Owner:** Heri Hermansyah\
**Primary Role:** Frontend Web Developer\
**Platform:** Responsive Web Application\
**Design Direction:** Neumorphism / Soft UI\
**Priority:** Performance, Accessibility, SEO, and User Experience

---

# 1. Project Overview

## 1.1 Project Description

Build a modern, professional, high-performance personal portfolio website for Heri Hermansyah, a Frontend Web Developer specializing in Next.js and Tailwind CSS.

The website will serve as a professional digital identity to showcase technical skills, professional experience, development services, and personal background.

The website must communicate technical expertise, professionalism, and the ability to build scalable, SEO-friendly, high-performance web applications.

The interface will use a refined Neumorphic design system with responsive layouts, subtle interactions, smooth animations, and reusable UI components.

## 1.2 Project Goals

Primary goals:

1. Establish a strong professional online presence.
2. Showcase technical skills and development expertise.
3. Present professional experience and services.
4. Attract recruiters, HR professionals, and freelance clients.
5. Generate professional inquiries through social media and contact forms.
6. Provide easy access to the latest downloadable CV.
7. Demonstrate frontend development capabilities through website quality and performance.

## 1.3 Target Audience

| Audience                | Primary Need                                 |
| ----------------------- | -------------------------------------------- |
| HRD / HR Professionals  | Evaluate technical qualifications            |
| Recruiters              | Review skills and professional experience    |
| Freelance Clients       | Evaluate services and technical capabilities |
| Potential Collaborators | Understand expertise and contact information |

## 1.4 Primary Conversion Goals

- Download CV.
- Contact through social media.
- Submit an inquiry through the contact form.
- Review professional experience and technical skills.

---

# 2. Technology Stack

## 2.1 Core Technologies

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| Next.js      | React framework with App Router     |
| TypeScript   | Static typing and maintainable code |
| Tailwind CSS | Utility-first styling               |
| Motion       | Animation and interaction system    |
| Lucide React | Consistent iconography              |

## 2.2 Supporting Libraries

| Library                  | Purpose                              |
| ------------------------ | ------------------------------------ |
| class-variance-authority | Component variants                   |
| clsx                     | Conditional class management         |
| tailwind-merge           | Resolve conflicting Tailwind classes |
| next-themes              | Light and dark theme management      |

## 2.3 Utility Architecture

Create:

`src/lib/utils.ts`

Responsibilities:

- Implement reusable `cn()` utility.
- Combine `clsx` and `tailwind-merge`.
- Support conditional classes.
- Provide a shared utility for all UI components.

Example:

```
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

# 3. Information Architecture & Sitemap

The website will use a multipage architecture powered by Next.js App Router.

## 3.1 Sitemap

```
/
├── Home
├── /skills
├── /experience
├── /services
├── /contact
└── /about
```

## 3.2 Global Layout

All pages must share:

- Global navigation.
- Brand logo / username.
- Responsive navigation menu.
- Theme switcher.
- Consistent page container.
- Global typography system.
- Footer.
- Reusable animation wrappers.

## 3.3 Navigation Behavior

- Clicking the logo or username navigates to `/`.
- Navigation links navigate to their corresponding pages.
- Active navigation item must be visually distinguishable.
- Mobile navigation uses a collapsible hamburger menu or drawer.
- Navigation must support keyboard interaction.
- Theme switching must be accessible.

---

# 4. Page Requirements

## 4.1 Home Page

**Route:** `/`

### Hero Section

Two-column responsive layout.

**Left Content**

Author:

Heri Hermansyah

Title:

Frontend Web Developer

Description:

"I specialize in building high-performance, SEO-friendly web applications using Next.js and Tailwind CSS. I don't just translate designs into code—I focus on writing clean, scalable architecture and optimizing loading speeds to deliver seamless user experiences that actually drive results."

Primary CTA:

- Download CV.

Secondary CTA:

- Contact Me.

**Right Content**

- Author profile image.
- Neumorphic image container.
- Responsive image sizing.
- Optimized image loading.
- Subtle entrance animation.

### Skills Preview Section

Display a selection of technical skills using reusable skill cards.

Requirements:

- Responsive grid.
- Skill icon.
- Skill name.
- Optional category.
- Hover interaction.
- Motion entrance animation.

### CTA Section

Encourage visitors to download the latest CV.

Requirements:

- Clear heading.
- Short supporting description.
- Download CV button.
- Neumorphic button interaction.

---

## 4.2 Skills Page

**Route:** `/skills`

### Hero Section

Title:

Skills

Subtitle:

"Tools I use to ship fast, clean UI."

### Skills Grid

Display technical skills in responsive card layouts.

Each skill card should support:

- Skill name.
- Skill icon.
- Skill category.
- Optional proficiency information.

Suggested categories:

- Frontend Development.
- Programming Languages.
- Styling & UI.
- Frameworks.
- Development Tools.
- Version Control.

Requirements:

- Responsive grid.
- Reusable skill card.
- Consistent spacing.
- Neumorphic card appearance.
- Hover and entrance animations.

Skill content must be data-driven rather than hardcoded inside individual components.

---

## 4.3 Experience Page

**Route:** `/experience`

### Hero Section

Title:

Experience

Subtitle:

"Where I've worked and what I've shipped."

### Work Experience Timeline

Create a responsive professional experience timeline.

Each entry should support:

- Company name.
- Position / job title.
- Employment type.
- Start date.
- End date or Present.
- Job description.
- Responsibilities.
- Technologies used.
- Optional company logo.

Requirements:

- Vertical timeline on desktop.
- Optimized mobile timeline.
- Chronological ordering.
- Clear date indicators.
- Reusable experience components.
- Scroll-triggered entrance animations.

---

## 4.4 Services Page

**Route:** `/services`

### Hero Section

Title:

Services

Subtitle:

"What I can build for you."

### Service Grid

Create reusable service cards for three primary services.

#### Service 01 — Web Application

Description:

Development of responsive, scalable, and modern web applications using Next.js and modern frontend technologies.

Tools:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.

#### Service 02 — Performance & SEO

Description:

Optimization of website performance, loading speed, technical SEO, and user experience to improve overall website quality.

Tools:

- Next.js.
- Lighthouse.
- Core Web Vitals.
- TypeScript.

#### Service 03 — Design to Code

Description:

Transforming UI/UX designs into responsive, pixel-conscious, accessible, and production-ready frontend interfaces.

Tools:

- HTML.
- CSS.
- Tailwind CSS.
- React.
- Motion.

### Service Card Structure

Each card must include:

- Service icon.
- Service title.
- Service description.
- Technology tags.
- Optional CTA.

Requirements:

- Reusable card component.
- Consistent card dimensions.
- Responsive grid.
- Hover and focus states.
- Subtle Motion animations.

---

## 4.5 Contact Page

**Route:** `/contact`

### Hero Section

Title:

Contact

Subtitle:

"Let's build something together."

### Contact Layout

Create a responsive two-column layout on desktop and stacked layout on mobile.

#### Social Media Section

Display contact links for available platforms:

- GitHub.
- LinkedIn.
- Instagram.
- Email.
- Other professional platforms.

Each social item should include:

- Platform icon.
- Platform name.
- External link.
- Accessible label.

#### Location Section

Display the author's professional location.

Requirements:

- Embedded map or lightweight map integration.
- Responsive container.
- Accessible location information.
- Lazy loading where applicable.

#### Contact Form

Fields:

1. Name.
2. Email.
3. Message.
4. Submit button.

Functional requirements:

- Required field validation.
- Email format validation.
- Clear validation messages.
- Loading state during submission.
- Success and error feedback.
- Prevent duplicate submissions.
- Accessible labels and keyboard navigation.

Implementation consideration:

Use a server-side contact endpoint or a trusted email service. Never expose private API keys in client-side code.

---

## 4.6 About Page

**Route:** `/about`

### Hero Section

Title:

About Me

Subtitle:

"Frontend developer focused on speed and clarity."

Description:

"I specialize in building high-performance, SEO-friendly web applications using Next.js and Tailwind CSS. I don't just translate designs into code—I focus on writing clean, scalable architecture and optimizing loading speeds to deliver seamless user experiences that actually drive results."

### About Details

Present three core professional principles.

**01 — Focus**

Clean, scalable architecture.

**02 — Priority**

Fast-loading and SEO-friendly pages.

**03 — Approach**

Turning designs into production-ready code.

Requirements:

- Clear content hierarchy.
- Responsive layout.
- Reusable information cards.
- Consistent Neumorphic styling.
- Subtle entrance animations.

---

# 5. Design System

## 5.1 Design Direction

**Primary Design Style:** Neumorphism / Soft UI.

The visual experience should communicate:

- Minimalism.
- Professionalism.
- Clarity.
- Modern frontend engineering.
- Visual consistency.

Design principles:

1. Soft shadows and highlights.
2. Subtle depth through raised and inset surfaces.
3. Rounded corners.
4. Minimal visual noise.
5. Consistent spacing.
6. Strong typography hierarchy.
7. Accessible contrast and interaction states.

Reference assets:

```
doc/
├── home.jpeg
├── about.jpeg
├── contact.jpeg
├── experience.jpeg
├── service.jpeg
├── skills.jpeg
└── component-kit-reusable.webp
```

The provided references should be reviewed before implementation to establish the final page layouts and component appearance.

## 5.2 Color Palette

Define reusable CSS variables.

```
  --color-neo-base: #e1f4f3;
  --color-neo-dark: #333333;
  --color-neo-muted: #706c61;
  --color-neo-light: #ffffff;
  --color-neo-shadow: #bed6d5;
```

The dark theme must have a separate, carefully designed palette rather than simply inverting the light theme.

## 5.3 Neumorphic Shadow System

```
  --shadow-neo-out:
    6px 6px 14px #bed6d5,
    -6px -6px 14px #ffffff;

  --shadow-neo-out-hover:
    8px 8px 18px #b6cecd,
    -8px -8px 18px #ffffff;

  --shadow-neo-in:
    inset 5px 5px 10px #bed6d5,
    inset -5px -5px 10px #ffffff;

  --shadow-neo-dark-in:
    inset 4px 4px 8px #1f1f1f,
    inset -4px -4px 8px #474747;

  --shadow-neo-sm:
    4px 4px 10px #bed6d5,
    -4px -4px 10px #ffffff;

  --shadow-neo-sm-in:
    inset 3px 3px 6px #bed6d5,
    inset -3px -3px 6px #ffffff;
```

Requirements:

- Use raised shadows for cards and buttons.
- Use inset shadows for inputs and pressed states.
- Use hover shadows for interactive surfaces.
- Ensure shadow colors are theme-aware.
- Avoid excessive shadows that reduce readability.

## 5.4 Typography

Use three font families.

| Font              | CSS Variable            | Usage                                   |
| ----------------- | ----------------------- | --------------------------------------- |
| Space Grotesk     | `--font-space-grotesk`  | Headings H1–H3                          |
| Plus Jakarta Sans | `--font-plus-jakarta`   | Body, descriptions, labels              |
| JetBrains Mono    | `--font-jetbrains-mono` | Tech tags, indices, dates, code accents |

Requirements:

- Use Next.js Font Optimization.
- Load only necessary font weights.
- Maintain consistent typographic hierarchy.
- Use responsive font sizing.

## 5.5 Border Radius

Primary component radius:

`rounded-xl`

All reusable components should follow the same radius system unless a specific component requires a different shape.

---

# 6. Reusable UI Component Architecture

Location:

`src/components/ui/`

Use Class Variance Authority (CVA) for component variants.

All components must support:

- Hover state.
- Focus-visible state.
- Active state.
- Disabled state where applicable.
- Consistent rounded-xl styling.
- Theme-aware appearance.
- Reusable class composition.

## 6.1 Button

File:

`src/components/ui/button.tsx`

Variants:

**Size**

- Small.
- Medium.
- Large.

**Variant**

- Primary.
- Secondary.

Default:

- Size: Small.
- Variant: Primary.

Required features:

- Circle button support.
- Disabled state.
- Loading state.
- Icon support.
- Accessible focus indicator.
- Button interaction animations.

## 6.2 Input

File:

`src/components/ui/input.tsx`

Sizes:

- Small.
- Medium.
- Large.

Required features:

- Label support.
- Placeholder.
- Error state.
- Disabled state.
- Focus state.
- Accessible validation messages.

## 6.3 Textarea

File:

`src/components/ui/textarea.tsx`

Sizes:

- Small.
- Medium.
- Large.

Required features:

- Resizable or configurable height.
- Placeholder.
- Error state.
- Disabled state.
- Focus state.

## 6.4 Switch

File:

`src/components/ui/switch.tsx`

Sizes:

- Small.
- Medium.
- Large.

Variants:

- Primary.
- Secondary.

Default:

- Size: Small.
- Variant: Primary.

Required features:

- Controlled and uncontrolled usage.
- Accessible switch semantics.
- Keyboard support.
- Disabled state.
- Smooth transition.

Used primarily for theme switching.

## 6.5 Card

File:

`src/components/ui/card.tsx`

Create composable card subcomponents:

- Card.
- CardHeader.
- CardTitle.
- CardDescription.
- CardFooter.
- CardAction.

Requirements:

- Reusable card composition.
- Neumorphic surface.
- Consistent spacing.
- Theme support.
- Optional interactive states.

## 6.6 Badge

File:

`src/components/ui/badge.tsx`

Sizes:

- Small.
- Medium.
- Large.

Variants:

- Primary.
- Secondary.

Default:

- Size: Small.
- Variant: Primary.

Use cases:

- Technology tags.
- Skill categories.
- Employment types.
- Professional labels.

---

# 7. Theme Management

Library:

`next-themes`

Support:

- Light theme.
- Dark theme.
- System preference.

Requirements:

1. Theme switcher must use the reusable Switch component.
2. Theme changes must be immediate.
3. Avoid flash of unstyled content (FOUC).
4. Persist the selected theme.
5. Respect system theme preferences.
6. All components must use theme-aware CSS variables.
7. Support smooth color transitions without excessive animation.

Implementation considerations:

- Create a reusable ThemeProvider.
- Configure `attribute="class"`.
- Use `suppressHydrationWarning` on the HTML root when required.
- Use an inline theme initialization strategy provided by next-themes.
- Prevent hydration mismatch.
- Avoid rendering theme-dependent UI before mounting when necessary.

---

# 8. Animation System

Library:

`motion`

Create a reusable animation system to centralize animation behavior and reduce repetitive animation code.

Primary file:

`src/components/animations/motion-wrapper.tsx`

## 8.1 Animation Architecture

Create reusable motion wrappers that can be consumed by page components.

Required animation capabilities:

| Animation              | Purpose                                |
| ---------------------- | -------------------------------------- |
| While In View          | Reveal elements when entering viewport |
| While Opening          | Animate component appearance           |
| While Scrolling        | Scroll-linked animations               |
| Enter Animation        | Initial appearance                     |
| Hover Animation        | Interactive hover effects              |
| Tap Animation          | Press feedback                         |
| Layout Animation       | Smooth layout changes                  |
| Exit Animation         | Animate component removal              |
| Typewriter             | Animated text                          |
| Transition             | Reusable transition presets            |
| Inheritance Transition | Parent-child transition coordination   |
| Tween                  | Time-based animation                   |
| Spring                 | Natural movement                       |
| Orchestration          | Sequential and staggered animations    |
| Theme Toggle           | Smooth theme interaction               |
| Smooth Animation       | Consistent movement and easing         |

## 8.2 Reusable Animation Presets

Create shared presets:

- Fade In.
- Fade Up.
- Fade Down.
- Slide Left.
- Slide Right.
- Scale In.
- Stagger Children.
- Hover Lift.
- Tap Scale.
- Smooth Layout.
- Exit Fade.

## 8.3 Implementation Requirements

- Use reusable animation components.
- Keep animation definitions centralized.
- Use client components only where animation requires them.
- Avoid unnecessary `"use client"` declarations.
- Preserve Server Component usage for static page content.
- Respect `prefers-reduced-motion`.
- Avoid expensive continuous animations.
- Optimize scroll-triggered animations.
- Avoid layout shifts caused by animation.

Important architecture principle:

A reusable Motion wrapper is a Client Component boundary. Server Components can consume it, but client-only behavior must remain encapsulated inside the animation component.

---

# 9. Recommended Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   │
│   ├── skills/
│   │   └── page.tsx
│   │
│   ├── experience/
│   │   └── page.tsx
│   │
│   ├── services/
│   │   └── page.tsx
│   │
│   ├── contact/
│   │   └── page.tsx
│   │
│   ├── about/
│   │   └── page.tsx
│   │
│   ├── sitemap.ts
│   └── robots.ts
│
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── switch.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   │
│   ├── animations/
│   │   └── motion-wrapper.tsx
│   │
│   ├── layout/
│   │   ├── navbar.tsx
│   │   ├── mobile-navigation.tsx
│   │   ├── footer.tsx
│   │   └── theme-toggle.tsx
│   │
│   ├── sections/
│   │   ├── home/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── services/
│   │   ├── contact/
│   │   └── about/
│   │
│   └── shared/
│       ├── section-heading.tsx
│       ├── social-links.tsx
│       └── container.tsx
│
├── data/
│   ├── skills.ts
│   ├── experience.ts
│   ├── services.ts
│   ├── projects.ts
│   └── social-links.ts
│
├── lib/
│   └── utils.ts
│
├── hooks/
│   └── use-mounted.ts
│
└── types/
    └── index.ts

public/
├── images/
│   └── profile/
├── cv/
│   └── heri-hermansyah-cv.pdf
└── icons/
```

---

# 10. Data-Driven Architecture

All repeatable content should be managed through centralized data files.

Examples:

- Skills: `src/data/skills.ts`
- Experience: `src/data/experience.ts`
- Services: `src/data/services.ts`
- Projects: `src/data/projects.ts`
- Social links: `src/data/social-links.ts`

Requirements:

1. Use TypeScript interfaces or types.
2. Use reusable rendering components.
3. Avoid duplicating markup.
4. Adding a new data entry must not require changes to the rendering component.
5. Support optional fields.
6. Maintain consistent ordering.

## Project Data Requirement

The project data architecture must support automatically generated project cards.

Adding a new entry to `src/data/projects.ts` should automatically render a new reusable card with:

- Project title.
- Description.
- Thumbnail.
- Technology badges.
- Project links.
- Motion entrance animation.

No component modifications should be necessary.

**Note:** A dedicated Projects page or a Projects section must be added to the sitemap before this acceptance criterion can be considered fully implemented. The current six-page sitemap does not explicitly include a projects destination.

---

# 11. Performance & SEO Requirements

Performance is a primary project objective.

## 11.1 Performance Targets

Target Lighthouse scores:

| Category       | Target |
| -------------- | ------ |
| Performance    | ≥ 95   |
| Accessibility  | ≥ 95   |
| Best Practices | ≥ 95   |
| SEO            | ≥ 95   |

Targets apply to desktop and mobile.

## 11.2 Core Web Vitals

Target real-user Core Web Vitals:

| Metric | Target        |
| ------ | ------------- |
| LCP    | ≤ 2.5 seconds |
| INP    | ≤ 200 ms      |
| CLS    | ≤ 0.1         |

## 11.3 Optimization Requirements

- Use Next.js Image Optimization.
- Use appropriate image formats.
- Optimize image dimensions.
- Lazy-load below-the-fold images.
- Prioritize the hero image appropriately.
- Minimize unnecessary JavaScript.
- Avoid unnecessary Client Components.
- Use Server Components by default.
- Reduce third-party dependencies.
- Avoid excessive Motion animations.
- Optimize font loading.
- Use dynamic imports for heavy components when appropriate.
- Prevent layout shifts.
- Optimize mobile rendering.
- Minimize blocking resources.

## 11.4 SEO Requirements

Implement:

- Dynamic page metadata.
- Unique page titles.
- Unique meta descriptions.
- Open Graph metadata.
- Twitter card metadata.
- Semantic HTML.
- Canonical URLs.
- Dynamic sitemap.
- Robots.txt.
- Descriptive image alt attributes.
- Structured data where relevant.

Use semantic landmarks:

```
<header>
<nav>
<main>
<section>
<footer>
```

Add appropriate structured data for a Person and professional profile where applicable.

---

# 12. Responsive Design Requirements

The website must work seamlessly across:

| Device       | Viewport      |
| ------------ | ------------- |
| Small Mobile | 320px         |
| Mobile       | 375px–480px   |
| Tablet       | 768px         |
| Laptop       | 1024px–1366px |
| Desktop      | 1440px+       |

Requirements:

- Mobile-first development.
- Responsive typography.
- Flexible containers.
- Responsive card grids.
- Collapsible mobile navigation.
- Touch-friendly controls.
- No horizontal overflow.
- Readable text at all screen sizes.
- Consistent spacing.
- Optimized images.

---

# 13. Accessibility Requirements

Target WCAG 2.2 AA.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels.
- Accessible error messages.
- Sufficient text contrast.
- Descriptive button labels.
- Meaningful image alt text.
- Reduced-motion support.
- Correct heading hierarchy.
- Accessible mobile navigation.
- Proper ARIA attributes where necessary.

Neumorphic styling must not compromise accessibility, particularly contrast and visibility of interactive controls.

---

# 14. Functional Requirements

| ID    | Requirement                    | Priority |
| ----- | ------------------------------ | -------- |
| FR-01 | Global navigation              | High     |
| FR-02 | Responsive mobile menu         | High     |
| FR-03 | Light/dark theme switching     | High     |
| FR-04 | Download CV                    | High     |
| FR-05 | Social media navigation        | High     |
| FR-06 | Contact form validation        | High     |
| FR-07 | Contact form submission        | High     |
| FR-08 | Dynamic skills rendering       | High     |
| FR-09 | Dynamic experience rendering   | High     |
| FR-10 | Dynamic service rendering      | High     |
| FR-11 | Reusable animation system      | Medium   |
| FR-12 | Scroll-triggered animations    | Medium   |
| FR-13 | Dynamic project card rendering | Medium   |
| FR-14 | Responsive location map        | Medium   |

---

# 15. Non-Functional Requirements

## Performance

- Lighthouse Performance, Accessibility, and Best Practices scores must target at least 95.
- Optimize Core Web Vitals.
- Avoid unnecessary JavaScript.
- Prioritize fast initial rendering.

## Reliability

- No broken navigation links.
- No console errors.
- No hydration errors.
- Contact form must provide appropriate feedback.
- CV download must reference the latest available PDF.

## Maintainability

- TypeScript throughout the application.
- Reusable UI components.
- Centralized data architecture.
- Centralized styling tokens.
- Shared animation presets.
- Consistent naming conventions.

## Scalability

- New skills, services, experience entries, and projects should be added through data files.
- New pages should reuse the existing layout and design system.
- UI variants should be managed through CVA.

---

# 16. Acceptance Criteria

The project is considered complete when the following requirements are satisfied.

### AC-01 — Navigation

Clicking the logo or username from any page navigates back to the homepage.

### AC-02 — Theme Switching

The theme switcher immediately changes between light and dark themes without FOUC.

The selected theme persists across page navigation and reloads.

### AC-03 — CV Download

Clicking Download CV triggers a direct download or opens the latest PDF CV cleanly.

### AC-04 — Data-Driven Projects

Adding a new entry to `src/data/projects.ts` automatically renders a new project card with Motion animations.

No changes to the reusable rendering component are required.

### AC-05 — Responsive Design

All pages function correctly from 320px mobile screens to 1440px+ desktop screens.

### AC-06 — Performance

Lighthouse scores meet the agreed performance, accessibility, and best-practice targets.

### AC-07 — Contact Form

Users can submit valid contact information and receive clear success or error feedback.

### AC-08 — Accessibility

All primary navigation and interactive elements are keyboard accessible.

### AC-09 — SEO

All pages contain appropriate metadata, semantic structure, and are discoverable through the generated sitemap.

### AC-10 — Animation

Reusable Motion components support entrance, hover, tap, layout, and exit animations while respecting reduced-motion preferences.

### AC-11 — Component Consistency

All reusable UI components support their documented variants, states, and theme configurations.

---

# 17. Development Phases

## Phase 01 — Project Foundation

- Initialize Next.js with App Router.
- Configure TypeScript.
- Install dependencies.
- Configure Tailwind CSS.
- Configure fonts.
- Establish design tokens.
- Configure global styles.
- Set up project architecture.

## Phase 02 — Design System & UI Components

- Implement `cn()` utility.
- Build Button.
- Build Input.
- Build Textarea.
- Build Switch.
- Build Card.
- Build Badge.
- Establish consistent component variants.

## Phase 03 — Global Layout

- Implement Navbar.
- Implement Mobile Navigation.
- Implement Footer.
- Implement ThemeProvider.
- Implement Theme Toggle.
- Establish responsive page containers.

## Phase 04 — Animation System

- Implement Motion Wrapper.
- Create reusable animation presets.
- Implement scroll-triggered animations.
- Implement hover and tap interactions.
- Implement reduced-motion support.

## Phase 05 — Page Development

Recommended implementation order:

1. Home.
2. Skills.
3. Experience.
4. Services.
5. About.
6. Contact.

## Phase 06 — Data Integration

- Create centralized TypeScript data files.
- Connect data to reusable components.
- Implement dynamic card rendering.
- Validate data structures.

## Phase 07 — SEO & Performance

- Implement metadata.
- Generate sitemap.
- Configure robots.txt.
- Optimize images.
- Optimize fonts.
- Audit Core Web Vitals.
- Run Lighthouse tests.

## Phase 08 — Quality Assurance

- Test desktop and mobile layouts.
- Test navigation.
- Test theme switching.
- Test CV downloads.
- Test contact form.
- Test keyboard accessibility.
- Check browser console.
- Validate all acceptance criteria.

---

# 18. Definition of Done

The portfolio is ready for production when:

- All six pages are implemented.
- All primary navigation works.
- All content is connected to the appropriate data sources.
- All reusable UI components are implemented.
- Light and dark themes work correctly.
- Animations are smooth and accessible.
- CV download works.
- Contact form works.
- Responsive layouts are verified.
- SEO metadata is implemented.
- Lighthouse targets are achieved.
- No critical runtime, hydration, or accessibility issues remain.

**Final Product Objective:**

Deliver a professional, visually consistent, highly performant personal portfolio that positions Heri Hermansyah as a capable Frontend Web Developer and converts visitors into professional opportunities.

## **Important implementation decisions**

Before development, there are four details worth resolving:

1\. **Neumorphism vs. Glassmorphism:** Your main design direction is Neumorphism, but the project-card acceptance criterion mentions Glassmorphism. I recommend keeping Neumorphism as the global design language unless you intentionally want a different project-card style.

2\. **Projects page:** You mention `projects.ts` in the acceptance criteria, but there is no Projects page in the sitemap. A dedicated `/projects` page would make the portfolio more convincing to freelance clients and recruiters.

3\. **Contact form backend:** The PRD defines the frontend and submission behavior, but the email delivery provider still needs to be selected.

4\. **Real content:** Actual work experience, skill entries, profile image, CV PDF, and social media URLs need to be supplied before production.

**My recommended next step:** Turn this PRD into a phased implementation plan with a complete component checklist and file-by-file development sequence for Next.js in VS Code.