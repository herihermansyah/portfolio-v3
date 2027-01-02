import {
  MotionItem,
  MotionScroll,
  MotionStagger,
  MotionTypewriter,
  MotionWrapper,
} from "@/animation";
import {
  Badge,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { experienceData } from "@/data/experiences-data";

/**
 * Experiences Page (Server Component — zero `"use client"`).
 * Matches `doc/experience.jpeg`: vertical timeline bar with circular dots
 * and Neumorphic cards mapped from `src/data/experiences-data.ts`.
 */
export function ExperiencesPage() {
  return (
    <section
      aria-labelledby="experiences-page-heading"
      className="flex flex-col gap-6"
    >
      {/* Hero heading */}
      <MotionWrapper preset="fadeDown" trigger="mount" className="space-y-1.5">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-neo-muted">
          <MotionTypewriter text="Experience" speed={0.04} showCursor={false} />
        </p>
        <h1
          id="experiences-page-heading"
          className="font-heading text-3xl font-bold tracking-tight text-neo-dark sm:text-4xl"
        >
          <MotionTypewriter
            text="Where I've worked and what I've shipped"
            speed={0.025}
            delay={0.12}
            showCursor={false}
          />
        </h1>
      </MotionWrapper>

      {/* Vertical timeline bar matching `doc/experience.jpeg` */}
      <div className="relative pl-8 sm:pl-10">
        {/* Continuous vertical bar line */}
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-2.5 w-2 rounded-full bg-neo-base shadow-neo-sm-in sm:left-3"
        />
        <MotionStagger
          className="flex flex-col gap-6"
          stagger={0.1}
          trigger="mount"
        >
          {experienceData.map((exp) => (
            <MotionItem
              key={exp.id}
              preset="slideLeft"
              hover
              className="relative"
            >
              {/* Timeline node dot aligned on the vertical bar */}
              <span
                aria-hidden="true"
                className="absolute top-8 -left-6.5 size-4 rounded-full bg-neo-dark ring-4 ring-neo-base shadow-neo-sm sm:-left-8"
              />

              <Card interactive className="shadow-neo-in">
                <CardHeader>
                  <CardTitle>{exp.title}</CardTitle>
                  <CardDescription className="font-medium text-neo-dark/80">
                    {exp.company}
                  </CardDescription>
                  <CardAction>
                    <Badge variant="secondary" size="sm">
                      {exp.period ?? `[Year – Year]`}
                    </Badge>
                  </CardAction>
                </CardHeader>

                <CardContent className="pt-2">
                  <p className="font-sans text-sm leading-relaxed text-neo-muted">
                    {exp.description}
                  </p>
                </CardContent>
              </Card>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
