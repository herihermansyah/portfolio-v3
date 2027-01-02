import type { Metadata } from "next";

import { ProjectsPage } from "@/components/page/projects-page";

export const metadata: Metadata = {
  title: "Projects — Heri Hermansyah",
  description: "Selected frontend web development projects and shipped builds.",
};

export default function Page() {
  return <ProjectsPage />;
}
