import type { Metadata } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/animation";
import { SiteLayouts } from "@/site-layout/site-layouts";
import { ThemeProvider } from "@/store/theme-provider";

export const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jet-brains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://her-dev.vercel.app"),
  title: {
    default:
      "Heri Hermansyah — Frontend Web Developer (Next.js & Tailwind CSS)",
    template: "%s | Heri Hermansyah",
  },
  description:
    "Portfolio Heri Hermansyah, Frontend Web Developer spesialis Next.js, TypeScript, dan Tailwind CSS. Tersedia untuk full-time, remote, dan proyek freelance.",
  applicationName: "Heri Hermansyah Portfolio",
  authors: [{ name: "Heri Hermansyah", url: "https://her-dev.vercel.app" }],
  creator: "Heri Hermansyah",
  publisher: "Heri Hermansyah",
  keywords: [
    "Heri Hermansyah",
    "Frontend Web Developer",
    "Frontend Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer Portfolio",
    "Hire Frontend Developer",
    "Freelance Frontend Developer",
    "Remote Frontend Engineer",
    "UI Engineering",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://her-dev.vercel.app",
    siteName: "Heri Hermansyah — Frontend Web Developer",
    title: "Heri Hermansyah — Frontend Web Developer (Next.js & Tailwind CSS)",
    description:
      "Frontend Web Developer portfolio untuk recruiter, HRD, dan klien freelance. Menampilkan studi kasus, arsitektur UI, dan performa web modern.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Heri Hermansyah — Frontend Web Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Heri Hermansyah — Frontend Web Developer",
    description:
      "Frontend Web Developer spesialis Next.js, TypeScript, dan Tailwind CSS. Open for full-time & freelance.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} ${plusJakartaSans.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neo-base text-neo-dark">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <MotionProvider>
            <SiteLayouts>{children}</SiteLayouts>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
