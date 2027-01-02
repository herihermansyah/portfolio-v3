import {
  AtSign,
  Mail,
  MessageCircle,
  Play,
  Send,
  Share2,
  Video,
} from "lucide-react";

import {
  MotionItem,
  MotionStagger,
  MotionTypewriter,
  MotionWrapper,
} from "@/animation";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Textarea,
} from "@/components/ui";
import {
  contactMapEmbedUrl,
  contactMediaData,
  socialMediaData,
  type ContactIconName,
} from "@/data/contact-data";

const contactIconMap: Record<ContactIconName, React.ReactNode> = {
  twitter: <AtSign className="size-5" aria-hidden="true" />,
  tiktok: <Video className="size-5" aria-hidden="true" />,
  youtube: <Play className="size-5" aria-hidden="true" />,
  facebook: <Share2 className="size-5" aria-hidden="true" />,
  mail: <Mail className="size-5" aria-hidden="true" />,
  whatsapp: <MessageCircle className="size-5" aria-hidden="true" />,
};

/**
 * Contact Page (Server Component — zero `"use client"`).
 * Matches `doc/contact.jpeg`: two-column layout with contact/social links,
 * accessible contact form, and lazy-loaded Google Maps embed for Surabaya.
 */
export function ContactPage() {
  return (
    <section
      aria-labelledby="contact-page-heading"
      className="flex flex-col gap-6"
    >
      {/* Hero heading */}
      <MotionWrapper preset="fadeDown" trigger="mount" className="space-y-1.5">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-neo-muted">
          <MotionTypewriter text="Contact" speed={0.04} showCursor={false} />
        </p>
        <h1
          id="contact-page-heading"
          className="font-heading text-3xl font-bold tracking-tight text-neo-dark sm:text-4xl"
        >
          <MotionTypewriter
            text="Let's build something together"
            speed={0.025}
            delay={0.12}
            showCursor={false}
          />
        </h1>
      </MotionWrapper>

      {/* Two-column layout: links on left, form on right */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Left column: direct contact media + social media links */}
        <address className="flex flex-col gap-6 not-italic">
          {/* Direct contact channels */}
          <div className="flex flex-col gap-3">
            <MotionStagger
              className="flex flex-col gap-3"
              stagger={0.08}
              trigger="mount"
            >
              <h2 className="font-heading text-base font-semibold text-neo-dark">
                Direct Contact
              </h2>
            </MotionStagger>
            <MotionStagger
              className="flex flex-col gap-3"
              stagger={0.08}
              trigger="mount"
            >
              {contactMediaData.map((item) => (
                <MotionItem key={item.id} preset="slideRight" hover tap>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={`${item.label}: ${item.value}`}
                    className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base"
                  >
                    <Card interactive className="flex items-center gap-4 p-4">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-neo-base text-neo-dark shadow-neo-in">
                        {contactIconMap[item.icon]}
                      </span>
                      <div className="min-w-0">
                        <p className="font-sans text-xs text-neo-muted">
                          {item.label}
                        </p>
                        <p className="truncate font-heading text-sm font-semibold text-neo-dark sm:text-base">
                          {item.value}
                        </p>
                      </div>
                    </Card>
                  </a>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>

          {/* Social media channels */}
          <div className="flex flex-col gap-3">
            <MotionStagger
              className="flex flex-col gap-3"
              stagger={0.08}
              trigger="mount"
            >
              <h2 className="font-heading text-base font-semibold text-neo-dark">
                Social Media
              </h2>
            </MotionStagger>
            <MotionStagger
              className="grid gap-3 sm:grid-cols-2"
              stagger={0.06}
              trigger="mount"
            >
              {socialMediaData.map((item) => (
                <MotionItem key={item.id} preset="fadeUp" hover tap>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label}: ${item.value}`}
                    className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base"
                  >
                    <Card interactive className="flex items-center gap-3 p-4">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-neo-base text-neo-dark shadow-neo-in">
                        {contactIconMap[item.icon]}
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-semibold text-neo-dark">
                          {item.label}
                        </p>
                        <p className="truncate font-sans text-xs text-neo-muted">
                          {item.value}
                        </p>
                      </div>
                    </Card>
                  </a>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </address>

        {/* Right column: semantic contact form */}
        <MotionWrapper preset="slideLeft" trigger="mount" delay={0.1}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
              <CardDescription>
                Fill out the form below and I&apos;ll get back to you soon.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form className="flex flex-col gap-5" action="#" method="post">
                <Input
                  name="name"
                  label="Name"
                  size="md"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />

                <Input
                  name="email"
                  type="email"
                  label="Email"
                  size="md"
                  placeholder="Your email"
                  autoComplete="email"
                  required
                />

                <Textarea
                  name="message"
                  label="Message"
                  size="md"
                  rows={5}
                  maxLength={500}
                  showCount
                  placeholder="Tell me about your project"
                  required
                />

                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    rightIcon={<Send className="size-4" aria-hidden="true" />}
                  >
                    Send Message
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </MotionWrapper>
      </div>

      {/* Location map embed (Surabaya, East Java) */}
      <MotionWrapper preset="fadeUp" delay={0.1}>
        <Card className="overflow-hidden p-3 sm:p-4">
          <div className="mb-3 px-1">
            <h2 className="font-heading text-base font-semibold text-neo-dark">
              Location — Surabaya, East Java
            </h2>
          </div>
          <div className="overflow-hidden rounded-xl shadow-neo-in">
            <iframe
              title="Map showing Surabaya, East Java"
              src={contactMapEmbedUrl}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-72 w-full sm:h-96"
            />
          </div>
        </Card>
      </MotionWrapper>
    </section>
  );
}
