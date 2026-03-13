import type { Metadata } from "next";
import { createMetadata, siteConfig } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: `Learn more about ${siteConfig.name} and our mission.`,
});

export default function AboutPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Our Mission
            </h1>
            <p className="text-lg text-muted-foreground">
              We&apos;re building the tools that help teams do their best work.
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-neutral dark:prose-invert mx-auto space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              Founded with a simple belief: great tools should be accessible to
              everyone. We set out to build a platform that combines power with
              simplicity, giving teams of all sizes the ability to build, ship,
              and grow.
            </p>

            <p className="leading-relaxed">
              Our team brings together decades of experience in software
              engineering, design, and product development. We&apos;ve worked at
              companies of all sizes, from startups to enterprises, and
              we&apos;ve seen firsthand the challenges that teams face.
            </p>

            <p className="leading-relaxed">
              Today, we serve thousands of teams worldwide, helping them move
              faster without sacrificing quality. Our platform is built on the
              latest technologies, designed for performance, and secured to
              enterprise standards.
            </p>
          </div>

          {/* Values */}
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Simplicity",
                description:
                  "We believe the best tools are the ones that get out of your way. Every feature is designed with clarity in mind.",
              },
              {
                title: "Performance",
                description:
                  "Speed matters. We obsess over performance so your team can focus on what matters most.",
              },
              {
                title: "Security",
                description:
                  "Trust is earned. We build security into every layer of our platform, not as an afterthought.",
              },
            ].map((value) => (
              <div key={value.title} className="text-center">
                <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
