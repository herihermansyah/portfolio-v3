export type ServiceIconName = "globe" | "gauge" | "sparkles";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  tools: string[];
}

/**
 * Three primary development services matching PRD Section 4.4 and `doc/service.jpeg`.
 */
export const serviceData: ServiceItem[] = [
  {
    id: "web-application",
    title: "Web Application",
    description:
      "Development of responsive, scalable, and modern web applications using Next.js and clean frontend architecture that stays easy to maintain as your product grows.",
    icon: "globe",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "performance-web-seo",
    title: "Performance Web & SEO",
    description:
      "Optimization of website performance, loading speeds, technical SEO, and Core Web Vitals so pages rank higher and deliver a seamless user experience.",
    icon: "gauge",
    tools: ["Next.js", "Lighthouse", "Core Web Vitals", "Metadata"],
  },
  {
    id: "design-to-code",
    title: "Design to Code",
    description:
      "Transforming UI/UX designs into responsive, pixel-conscious, accessible, and production-ready frontend interfaces powered by Tailwind CSS and Motion.",
    icon: "sparkles",
    tools: ["HTML", "CSS", "Tailwind CSS", "Motion"],
  },
];
