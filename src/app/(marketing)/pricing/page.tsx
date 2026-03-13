import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo/metadata";
import { PricingCard } from "@/components/marketing/pricing-card";
import type { PricingTier } from "@/types";

export const metadata: Metadata = createMetadata({
  title: "Pricing",
  description:
    "Simple, transparent pricing. Choose the plan that works for you.",
});

const tiers: PricingTier[] = [
  {
    name: "Free",
    description: "Perfect for getting started and exploring the platform.",
    price: "$0",
    period: "month",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "1 GB storage",
      "API access",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    description: "For growing teams that need more power and flexibility.",
    price: "$29",
    period: "month",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "100 GB storage",
      "API access",
      "Custom integrations",
      "Team collaboration",
      "SSO authentication",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For organizations with advanced security and compliance needs.",
    price: "$99",
    period: "month",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated support",
      "Custom contracts",
      "SLA guarantee",
      "Advanced security",
      "Audit logs",
      "Custom onboarding",
      "Multi-region deployment",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No surprises. Choose the plan that fits your needs
            and scale as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {tiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>

        {/* FAQ teaser */}
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <p className="text-sm text-muted-foreground">
            Have questions? Check out our{" "}
            <a href="/contact" className="text-primary hover:underline">
              contact page
            </a>{" "}
            or reach out to our team.
          </p>
        </div>
      </div>
    </div>
  );
}
