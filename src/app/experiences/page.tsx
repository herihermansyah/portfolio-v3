import type { Metadata } from "next";

import { ExperiencesPage } from "@/components/page/experiences-page";

export const metadata: Metadata = {
  title: "Experiences — Heri Hermansyah",
  description: "Professional work experience timeline and delivered frontend impact.",
};

export default function Page() {
  return <ExperiencesPage />;
}
