import type { Metadata } from "next";

import { ServicesPage } from "@/components/page/services-page";

export const metadata: Metadata = {
  title: "Services — Heri Hermansyah",
  description: "Web Application development, Performance & SEO optimization, and Design to Code services.",
};

export default function Page() {
  return <ServicesPage />;
}
