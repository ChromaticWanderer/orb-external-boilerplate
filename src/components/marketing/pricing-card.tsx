"use client";

import Link from "next/link";
import * as motion from "motion/react-client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconCheck } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/types";

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

export function PricingCard({ tier, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className={cn(
          "relative flex h-full flex-col",
          tier.highlighted &&
            "border-primary shadow-lg shadow-primary/10 scale-[1.02]"
        )}
      >
        {tier.highlighted && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <Badge className="px-3 py-1">Most Popular</Badge>
          </div>
        )}
        <CardHeader className="pb-4">
          <CardTitle className="text-xl">{tier.name}</CardTitle>
          <CardDescription>{tier.description}</CardDescription>
          <div className="mt-4">
            <span className="text-4xl font-bold">{tier.price}</span>
            {tier.period && (
              <span className="text-muted-foreground">/{tier.period}</span>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          <ul className="space-y-3">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button
            className="w-full"
            variant={tier.highlighted ? "default" : "outline"}
            asChild
          >
            <Link href="/contact">{tier.cta}</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
