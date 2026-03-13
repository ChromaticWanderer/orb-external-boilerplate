import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";
import withPWA from "@ducanh2912/next-pwa";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Add remote image domains here as needed
      // {
      //   protocol: "https",
      //   hostname: "example.com",
      // },
    ],
  },
};

// Wrap with PWA support
const withPWAConfig = withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

// Wrap with Sentry — only active when DSN is set
const config = process.env.NEXT_PUBLIC_SENTRY_DSN
  ? withSentryConfig(withPWAConfig(nextConfig), {
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      silent: !process.env.CI,
      widenClientFileUpload: true,
      hideSourceMaps: true,
      disableLogger: true,
    })
  : withPWAConfig(nextConfig);

export default config;
