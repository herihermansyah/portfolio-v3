import {
  Code2,
  GitBranch,
  Layers,
  Layout,
  Palette,
  Wrench,
} from "lucide-react";

import {
  MotionItem,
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
import { skillsData, type SkillIconName } from "@/data/skills-data";

const skillIconMap: Record<SkillIconName, React.ReactNode> = {
  layout: <Layout className="size-5" aria-hidden="true" />,
  code: <Code2 className="size-5" aria-hidden="true" />,
  palette: <Palette className="size-5" aria-hidden="true" />,
  layers: <Layers className="size-5" aria-hidden="true" />,
  wrench: <Wrench className="size-5" aria-hidden="true" />,
  gitBranch: <GitBranch className="size-5" aria-hidden="true" />,
};

/**
 * Skills Page (Server Component — zero `"use client"`).
 * Matches `doc/skills.jpeg`: section heading + responsive grid of categorized
 * skill cards driven by `src/data/skills-data.ts`.
 */
export function SkillsPage() {
  return (
    <section
      aria-labelledby="skills-page-heading"
      className="flex flex-col gap-6"
    >
      {/* Hero heading */}
      <MotionWrapper preset="fadeDown" trigger="mount" className="space-y-1.5">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-neo-muted">
          <MotionTypewriter text="Skills" speed={0.04} showCursor={false} />
        </p>
        <h1
          id="skills-page-heading"
          className="font-heading text-3xl font-bold tracking-tight text-neo-dark sm:text-4xl"
        >
          <MotionTypewriter
            text="Tools I use to ship fast"
            speed={0.025}
            delay={0.12}
            showCursor={false}
          />
        </h1>
      </MotionWrapper>

      {/* Categorized skill cards grid */}
      <MotionStagger
        className="grid gap-6 md:grid-cols-2"
        stagger={0.3}
        trigger="mount"
      >
        {skillsData.map((group) => (
          <MotionItem key={group.id} preset="fadeUp" hover tap>
            <Card interactive className="h-full shadow-neo-in">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-neo-base text-neo-dark shadow-neo-sm">
                    {skillIconMap[group.icon]}
                  </span>
                  <CardTitle>{group.category}</CardTitle>
                </div>

                <CardAction>
                  <Badge variant="secondary" size="sm">
                    {group.skills.length}{" "}
                    {group.skills.length === 1 ? "tool" : "tools"}
                  </Badge>
                </CardAction>

                <CardDescription className="pt-1">
                  Core capabilities in {group.category.toLowerCase()}.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl bg-neo-base px-3.5 py-2 shadow-neo-in"
                    >
                      <span className="font-sans text-sm font-medium text-neo-dark">
                        {skill.name}
                      </span>
                      {skill.proficiency && (
                        <Badge variant="primary" size="sm">
                          {skill.proficiency}
                        </Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </MotionItem>
        ))}
      </MotionStagger>
    </section>
  );
}
