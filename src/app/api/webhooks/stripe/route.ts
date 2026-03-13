/**
 * Stripe Webhook Handler (Optional)
 *
 * To enable:
 * 1. Set STRIPE_SECRET_KEY in .env.local
 * 2. Set STRIPE_WEBHOOK_SECRET in .env.local
 * 3. Configure your Stripe webhook endpoint to point to /api/webhooks/stripe
 *
 * For local development, use the Stripe CLI:
 *   stripe listen --forward-to localhost:3000/api/webhooks/stripe
 */

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe/client";
import { handleWebhookEvent } from "@/lib/stripe/webhooks";

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  try {
    await handleWebhookEvent(event);
    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
