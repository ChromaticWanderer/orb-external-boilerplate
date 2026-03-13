import Stripe from "stripe";

/**
 * Stripe webhook event handler.
 *
 * Add your business logic for each event type.
 * Common events to handle:
 * - checkout.session.completed — user completed payment
 * - customer.subscription.updated — subscription changed
 * - customer.subscription.deleted — subscription cancelled
 * - invoice.payment_failed — payment failed
 */
export async function handleWebhookEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      // TODO: Fulfill the purchase
      // - Update user's subscription status in your database
      // - Send confirmation email
      console.log("Checkout completed:", session.id);
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      // TODO: Update subscription status in your database
      console.log("Subscription updated:", subscription.id);
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      // TODO: Revoke access / downgrade to free tier
      console.log("Subscription cancelled:", subscription.id);
      break;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object as Stripe.Invoice;
      // TODO: Notify user of failed payment
      console.log("Payment failed:", invoice.id);
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }
}
