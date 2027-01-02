import type { Metadata } from "next";

import { SkillsPage } from "@/components/page/skills-page";

export const metadata: Metadata = {
  title: "Skills — Heri Hermansyah",
  description: "Tools, languages, frameworks, and workflows used to ship fast, clean UI.",
};

export default function Page() {
  return <SkillsPage />;
}
