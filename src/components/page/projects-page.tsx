import { ExternalLink, FolderKanban } from "lucide-react";

import {
  MotionItem,
  MotionStagger,
  MotionTypewriter,
  MotionWrapper,
} from "@/animation";
import {
  Badge,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { projectData } from "@/data/project-data";
import { cn } from "@/libs/utils";

/**
 * Projects Page (Server Component — zero `"use client"`).
 * Dynamically renders `projectData` from `src/data/project-data.ts`
 * inside interactive, animated Neumorphic cards.
 */
export function ProjectsPage() {
  return (
    <section
      aria-labelledby="projects-page-heading"
      className="flex flex-col gap-6 justify-center items-center lg:items-stretch"
    >
      {/* Hero heading */}
      <MotionWrapper preset="fadeDown" trigger="mount" className="space-y-1.5">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-neo-muted">
          <MotionTypewriter text="Projects" speed={0.04} showCursor={false} />
        </p>
        <h1
          id="projects-page-heading"
          className="font-heading text-3xl font-bold tracking-tight text-neo-dark sm:text-4xl"
        >
          <MotionTypewriter
            text="Selected work & shipped builds"
            showCursor={false}
            speed={0.025}
            delay={0.12}
          />
        </h1>
      </MotionWrapper>

      {/* Dynamic project grid */}
      <MotionStagger
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        stagger={0.06}
        trigger="mount"
      >
        {projectData.map((project) => (
          <MotionItem key={project.id} preset="fadeUp" hover tap>
            <Card interactive className="flex h-full flex-col justify-between">
              <div>
                {/* Placeholder thumbnail frame — swap with <Image> when real URLs are added */}
                <div className="mb-4 flex aspect-video w-full items-center justify-center rounded-xl bg-neo-base text-neo-muted shadow-neo-in">
                  <FolderKanban className="size-8" aria-hidden="true" />
                </div>

                <CardHeader className="p-0">
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>

                {project.tack.length > 0 && (
                  <CardContent className="flex flex-wrap gap-2 pt-3">
                    {project.tack.map((tech) => (
                      <Badge key={tech} variant="secondary" size="sm">
                        {tech}
                      </Badge>
                    ))}
                  </CardContent>
                )}
              </div>

              <CardFooter className="pt-5 flex justify-center">
                {/* <span className="font-mono text-xs text-neo-muted">
                  #{String(project.id).padStart(2, "0")}
                </span> */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "sm" }),
                    )}
                  >
                    View Code
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={project.urlLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "sm" }),
                    )}
                  >
                    Live Demo
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </CardFooter>
            </Card>
          </MotionItem>
        ))}
      </MotionStagger>
    </section>
  );
}
