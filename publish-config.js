/**
 * Lightshop publish settings — edit before production deploy.
 * Loaded synchronously from lightshop.html before lightshop.js
 */
window.LIGHTSHOP_PUBLISH = {
  /** Full site origin, no trailing slash, e.g. "https://www.yourdomain.com" */
  siteUrl: "https://lucan24.github.io",
  /** Path to this app on your domain (leading slash) */
  indexPath: "/lightshop/lightshop.html",
  /** Social / link preview image path (served from site root) */
  ogImagePath: "/lightshop/og-image.svg",
  /** Fixed demo strip at bottom; set false when the product is fully live */
  showDemoBanner: true,
  /** Shown in the top bar Support link (mailto) */
  supportEmail: "support@lightshop.com",
  /**
   * Stripe Checkout API origin (HTTPS in production, no trailing slash).
   * Leave empty or set checkoutDemoMode true for local/demo fulfillment without Stripe.
   * Example production: "https://api.yourdomain.com"
   */
  checkoutApiBase: "",
  /** When true, "Continue to Stripe" completes in-browser (no server). Use on GitHub Pages until API is deployed. */
  checkoutDemoMode: true,
  /**
   * After Buy now in Lightning / Golden, buyers get this many minutes to finish checkout.
   * The item stays on hold and the round timer pauses while the checkout sheet is open.
   */
  roundCheckoutGraceMinutes: 10,
  /** Plausible analytics: your site id, e.g. "lightshop.com" — leave "" to disable */
  plausibleDomain: "",
  /** Optional override for Plausible script URL */
  plausibleSrc: "https://plausible.io/js/script.js"
};
