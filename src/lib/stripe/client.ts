import Stripe from "stripe";

/**
 * Server-side Stripe client.
 * Only use in API routes and server actions — never expose to the browser.
 *
 * To enable Stripe:
 * 1. Set STRIPE_SECRET_KEY in .env.local
 * 2. Set STRIPE_WEBHOOK_SECRET in .env.local
 * 3. Customize pricing tiers below
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  typescript: true,
});

/**
 * Example pricing configuration.
 * Replace with your actual Stripe price IDs after creating products.
 */
export const PRICING = {
  free: {
    name: "Free",
    priceId: "",
    amountCents: 0,
    currency: "usd",
  },
  pro: {
    name: "Pro",
    priceId: "", // Set your Stripe price ID here
    amountCents: 2900, // $29.00/month
    currency: "usd",
  },
  enterprise: {
    name: "Enterprise",
    priceId: "", // Set your Stripe price ID here
    amountCents: 9900, // $99.00/month
    currency: "usd",
  },
} as const;

/**
 * Create a Stripe Checkout Session for a subscription.
 */
export async function createCheckoutSession({
  priceId,
  customerId,
  successUrl,
  cancelUrl,
  metadata,
}: {
  priceId: string;
  customerId?: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}) {
  return stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    ...(customerId ? { customer: customerId } : {}),
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata,
  });
}

/**
 * Create a Stripe Customer Portal session for managing subscriptions.
 */
export async function createPortalSession({
  customerId,
  returnUrl,
}: {
  customerId: string;
  returnUrl: string;
}) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}
