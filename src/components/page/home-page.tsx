import Image from "next/image";
import Link from "next/link";
import { Download, Mail } from "lucide-react";
import {
  MotionItem,
  MotionStagger,
  MotionTypewriter,
  MotionWrapper,
} from "@/animation";
import {
  buttonVariants,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { cn } from "@/libs/utils";

const quickStats = [
  { value: "4", label: "Languages" },
  { value: "2", label: "Frameworks" },
  { value: "3", label: "Styling tools" },
  { value: "4", label: "Dev tools" },
] as const;

const heroDescription =
  "I specialize in building high-performance, SEO-friendly web applications using Next.js and Tailwind CSS. I don't just translate designs into code—I focus on writing clean, scalable architecture and optimizing loading speeds to deliver seamless user experiences that actually drive results.";

/**
 * Home Page (Server Component — zero `"use client"`).
 * Matches `doc/home.jpeg`: two-column hero card with typewriter text,
 * neumorphic portrait, CV download, stats grid, and CTA bar.
 */
export function HomePage() {
  return (
    <div className="flex flex-col gap-6 my-5">
      {/* Hero section: two-column responsive layout */}
      <MotionWrapper preset="fadeUp" trigger="mount" transition="gentle">
        <Card aria-labelledby="Home-hero-heading" className="shadow-neo-in">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left content: author, title, description (typewriter), and CTAs */}
            <div className="flex flex-col gap-4">
              <MotionWrapper preset="fadeDown" trigger="mount" delay={0.05}>
                <p className="font-sans text-sm font-medium text-neo-muted sm:text-base">
                  <MotionTypewriter
                    text="Hi, I'm Heri Hermansyah"
                    speed={0.025}
                    delay={0.05}
                    showCursor={false}
                  />
                </p>
              </MotionWrapper>

              <MotionWrapper preset="fadeUp" trigger="mount" delay={0.12}>
                <h1
                  id="home-hero-heading"
                  className="font-heading text-2xl font-bold leading-8 tracking-tight text-neo-dark sm:text-4xl lg:text-[52px] lg:leading-13"
                >
                  <MotionTypewriter
                    text="Frontend Web Developer - Software Engineer"
                    speed={0.022}
                    delay={0.2}
                    showCursor={false}
                  />
                </h1>
              </MotionWrapper>

              <MotionWrapper preset="fadeIn" trigger="mount" delay={0.25}>
                <p className="font-sans text-sm leading-relaxed text-neo-muted sm:text-base">
                  <MotionTypewriter
                    text={heroDescription}
                    speed={0.004}
                    delay={0.35}
                    showCursor={false}
                  />
                </p>
              </MotionWrapper>
            </div>

            {/* Right content: neumorphic profile image container */}
            <MotionWrapper
              preset="scaleIn"
              trigger="mount"
              delay={0.2}
              hover
              className="mx-auto w-full max-w-xs sm:max-w-sm lg:ml-auto lg:mr-0"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neo-base p-3 shadow-neo-out">
                <div className="relative size-full overflow-hidden rounded-xl shadow-neo-in">
                  <Image
                    src="/author.webp"
                    alt="Heri Hermansyah — Frontend Web Developer"
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 280px"
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </MotionWrapper>
          </div>
        </Card>
      </MotionWrapper>

      {/* Bottom CTA banner matching `doc/home.jpeg` */}
      <MotionWrapper preset="fadeUp">
        <Card
          aria-label="Call to cation"
          className="shadow-neo-in flex flex-col gap-5 text-center"
        >
          <p className="font-heading text-lg font-semibold text-neo-dark sm:text-xl">
            Let&apos;s build something fast, clean and SEO-friendly.
          </p>

          {/* Primary & secondary CTAs */}
          <MotionWrapper
            preset="fadeUp"
            trigger="mount"
            delay={0.35}
            className="flex flex-col lg:flex-1 gap-3 pt-2"
          >
            <a
              href="/heri-hermansyah-frontend-web.pdf"
              download
              className={cn(buttonVariants({ variant: "primary", size: "md" }))}
            >
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "secondary", size: "md" }),
              )}
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </Link>
          </MotionWrapper>
        </Card>
      </MotionWrapper>

      {/* Quick stats row matching `doc/home.jpeg` */}
      <section aria-label="Skill highlights">
        <MotionStagger
          className="grid grid-cols-2 text-center gap-4 sm:gap-6 lg:grid-cols-4"
          stagger={0.08}
        >
          {quickStats.map((stat) => (
            <MotionItem key={stat.label} preset="fadeUp" hover tap>
              <Link href={"/skills"}>
                <Card interactive className="h-full p-5 shadow-neo-in">
                  <CardHeader className="gap-1">
                    <CardTitle className="font-heading text-3xl font-bold text-neo-dark">
                      {stat.value}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-1">
                    <p className="font-sans text-sm text-neo-muted">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </MotionItem>
          ))}
        </MotionStagger>
      </section>
    </div>
  );
}
