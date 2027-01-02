export type SkillIconName =
  | "layout"
  | "code"
  | "palette"
  | "layers"
  | "wrench"
  | "gitBranch";

export interface SkillItem {
  name: string;
  category: string;
  icon: SkillIconName;
  /** Optional proficiency indicator (e.g., "Advanced", "Intermediate"). */
  proficiency?: string;
}

export interface SkillCategoryGroup {
  id: string;
  category: string;
  icon: SkillIconName;
  skills: SkillItem[];
}

/**
 * Centralized skill categories matching PRD Section 4.2 and `doc/skills.jpeg`.
 * Pure serializable data (string icon keys) so Server Components can render safely.
 */
export const skillsData: SkillCategoryGroup[] = [
  {
    id: "frontend-development",
    category: "Frontend Development",
    icon: "layout",
    skills: [
      {
        name: "Responsive Web Design",
        category: "Frontend Development",
        icon: "layout",
        proficiency: "Advanced",
      },
      {
        name: "Semantic HTML",
        category: "Frontend Development",
        icon: "layout",
        proficiency: "Advanced",
      },
      {
        name: "Web Accessibility (WCAG)",
        category: "Frontend Development",
        icon: "layout",
        proficiency: "Proficient",
      },
      {
        name: "Core Web Vitals & SEO",
        category: "Frontend Development",
        icon: "layout",
        proficiency: "Proficient",
      },
    ],
  },
  {
    id: "programming-languages",
    category: "Programming Languages",
    icon: "code",
    skills: [
      {
        name: "JavaScript",
        category: "Programming Languages",
        icon: "code",
        proficiency: "Advanced",
      },
      {
        name: "TypeScript",
        category: "Programming Languages",
        icon: "code",
        proficiency: "Advanced",
      },
      {
        name: "HTML",
        category: "Programming Languages",
        icon: "code",
        proficiency: "Advanced",
      },
      {
        name: "CSS",
        category: "Programming Languages",
        icon: "code",
        proficiency: "Advanced",
      },
    ],
  },
  {
    id: "styling-ui",
    category: "Styling & UI",
    icon: "palette",
    skills: [
      {
        name: "Tailwind CSS",
        category: "Styling & UI",
        icon: "palette",
        proficiency: "Advanced",
      },
      {
        name: "Motion",
        category: "Styling & UI",
        icon: "palette",
        proficiency: "Proficient",
      },
      {
        name: "React Swiper",
        category: "Styling & UI",
        icon: "palette",
        proficiency: "Proficient",
      },
    ],
  },
  {
    id: "frameworks",
    category: "Frameworks",
    icon: "layers",
    skills: [
      {
        name: "React",
        category: "Frameworks",
        icon: "layers",
        proficiency: "Advanced",
      },
      {
        name: "Next.js",
        category: "Frameworks",
        icon: "layers",
        proficiency: "Advanced",
      },
    ],
  },
  {
    id: "development-tools",
    category: "Development Tools",
    icon: "wrench",
    skills: [
      {
        name: "VS Code",
        category: "Development Tools",
        icon: "wrench",
        proficiency: "Advanced",
      },
      {
        name: "Antigravity",
        category: "Development Tools",
        icon: "wrench",
        proficiency: "Proficient",
      },
      {
        name: "Vercel",
        category: "Development Tools",
        icon: "wrench",
        proficiency: "Proficient",
      },
      {
        name: "Lighthouse",
        category: "Development Tools",
        icon: "wrench",
        proficiency: "Proficient",
      },
    ],
  },
  {
    id: "version-control",
    category: "Version Control",
    icon: "gitBranch",
    skills: [
      {
        name: "Git",
        category: "Version Control",
        icon: "gitBranch",
        proficiency: "Advanced",
      },
      {
        name: "GitHub",
        category: "Version Control",
        icon: "gitBranch",
        proficiency: "Advanced",
      },
    ],
  },
];
