"use client";

import * as motion from "motion/react-client";
import {
  IconRocket,
  IconShieldCheck,
  IconChartBar,
  IconBolt,
  IconCloud,
  IconUsers,
} from "@tabler/icons-react";

const features = [
  {
    icon: IconRocket,
    title: "Lightning Fast",
    description:
      "Built on the latest web technologies for blazing-fast performance. Your users will notice the difference.",
  },
  {
    icon: IconShieldCheck,
    title: "Secure by Default",
    description:
      "Enterprise-grade security built in from day one. Row-level security, encryption, and compliance ready.",
  },
  {
    icon: IconChartBar,
    title: "Powerful Analytics",
    description:
      "Deep insights into your data with real-time dashboards and customizable reports.",
  },
  {
    icon: IconBolt,
    title: "Easy Integration",
    description:
      "Connect with your favorite tools in minutes. RESTful APIs and webhooks for everything.",
  },
  {
    icon: IconCloud,
    title: "Cloud Native",
    description:
      "Deployed globally on edge infrastructure. Auto-scaling, zero-downtime deployments.",
  },
  {
    icon: IconUsers,
    title: "Team Collaboration",
    description:
      "Built for teams of all sizes. Role-based access, shared workspaces, and real-time collaboration.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.p
            className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Features
          </motion.p>
          <motion.h2
            className="mb-4 text-3xl font-bold tracking-tight md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Everything you need to succeed
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A comprehensive suite of tools designed to help you build, launch,
            and grow your product.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
