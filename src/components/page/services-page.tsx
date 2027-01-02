import { Gauge, Globe, Sparkles } from "lucide-react";

import {
  MotionItem,
  MotionStagger,
  MotionTypewriter,
  MotionWrapper,
} from "@/animation";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { serviceData, type ServiceIconName } from "@/data/service-data";

const serviceIconMap: Record<ServiceIconName, React.ReactNode> = {
  globe: <Globe className="size-6" aria-hidden="true" />,
  gauge: <Gauge className="size-6" aria-hidden="true" />,
  sparkles: <Sparkles className="size-6" aria-hidden="true" />,
};

/**
 * Services Page (Server Component — zero `"use client"`).
 * Matches `doc/service.jpeg`: three interactive animated cards mapped
 * from `src/data/service-data.ts` with icons, descriptions, and tech tags.
 */
export function ServicesPage() {
  return (
    <section
      aria-labelledby="services-page-heading"
      className="flex flex-col gap-6"
    >
      {/* Hero heading */}
      <MotionWrapper preset="fadeDown" trigger="mount" className="space-y-1.5">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-neo-muted">
          <MotionTypewriter text="Services" speed={0.04} showCursor={false} />
        </p>
        <h1
          id="services-page-heading"
          className="font-heading text-3xl font-bold tracking-tight text-neo-dark sm:text-4xl"
        >
          <MotionTypewriter
            text="What I can build for you"
            speed={0.028}
            delay={0.12}
            showCursor={false}
          />
        </h1>
      </MotionWrapper>

      {/* Three service cards grid */}
      <MotionStagger
        className="grid gap-6 md:grid-cols-3"
        stagger={0.12}
        trigger="mount"
      >
        {serviceData.map((service, index) => (
          <MotionItem key={service.id} preset="scaleIn" hover tap>
            <Card
              interactive
              className="flex h-full flex-col justify-between shadow-neo-in"
            >
              <div>
                <MotionWrapper
                  preset="fadeIn"
                  trigger="mount"
                  delay={0.15 + index * 0.1}
                  className="mb-6 inline-flex size-14 items-center justify-center rounded-full bg-neo-base text-neo-dark shadow-neo-out"
                >
                  {serviceIconMap[service.icon]}
                </MotionWrapper>

                <CardHeader className="gap-2">
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>
                    <MotionTypewriter
                      text={service.description}
                      speed={0.009}
                      delay={0.002}
                      showCursor={false}
                    />
                  </CardDescription>
                </CardHeader>
              </div>

              <CardContent className="pt-6">
                <CardFooter className="flex-wrap justify-start gap-2 p-0">
                  {service.tools.map((tool) => (
                    <Badge key={tool} variant="secondary" size="sm">
                      {tool}
                    </Badge>
                  ))}
                </CardFooter>
              </CardContent>
            </Card>
          </MotionItem>
        ))}
      </MotionStagger>
    </section>
  );
}
