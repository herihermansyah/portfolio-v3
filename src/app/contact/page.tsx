import type { Metadata } from "next";

import { ContactPage } from "@/components/page/contact-page";

export const metadata: Metadata = {
  title: "Contact — Heri Hermansyah",
  description: "Get in touch via social media, email, WhatsApp, or the contact form.",
};

export default function Page() {
  return <ContactPage />;
}
