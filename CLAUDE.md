# Project Name

> Replace this with your project's name and description.

## Tech Stack

- Next.js 16, React 19, TypeScript 5 (strict)
- Tailwind CSS 4 + shadcn/ui + @tabler/icons-react
- Supabase (standalone database) + Supabase Auth
- Stripe (optional, for payments)
- motion (Framer Motion v12) for animations
- @tanstack/react-query for server state
- Vitest + Testing Library for testing
- Sentry for error tracking (optional)
- Resend for email (optional)
- Upstash for rate limiting (optional)
- @react-pdf/renderer for PDF generation
- @aws-sdk for S3-compatible file uploads
- @ducanh2912/next-pwa for PWA support

## Project Structure

- `src/app/(marketing)/` — Public pages (landing, about, pricing, contact)
- `src/app/(auth)/` — Auth pages (login, signup, callback) — optional, enable via NEXT_PUBLIC_ENABLE_AUTH
- `src/app/(app)/` — Authenticated app area (dashboard, settings) — optional
- `src/components/` — UI, marketing, layout, shared, and form components
- `src/lib/` — Supabase clients, Stripe helpers, SEO metadata, email, rate limiting, uploads, audit, PDF, utilities
- `src/__tests__/` — Test files (Vitest + Testing Library)
- `src/providers/` — React context providers (theme, query, toast)
- `src/hooks/` — Custom React hooks
- `src/types/` — Shared TypeScript types

## Key Patterns

- Supabase clients: always use helpers in `lib/supabase/` — never create inline
- Auth: Supabase Auth (email + OAuth), helpers in `lib/auth/supabase-auth.ts`
- SEO: use `createMetadata()` from `lib/seo/metadata.ts` for page metadata
- Forms: react-hook-form + Zod validation
- Styling: Tailwind CSS with CSS variables for theming (light/dark)
- Toasts: use `sonner` via the toast provider
- Testing: Vitest + Testing Library — run `npm test` or `npm run test:watch`
- Rate limiting: use `withRateLimit` wrapper from `lib/rate-limit.ts` on API routes
- Email: use helpers in `lib/email/templates.ts` (Resend)
- File uploads: presigned URL pattern via `lib/upload/presigned.ts`
- PDF generation: templates in `lib/pdf/templates/`, generate via `lib/pdf/generate.ts`
- Audit logging: use `logAuditEvent` from `lib/audit/logger.ts`
- Cron jobs: add Vercel cron routes in `app/api/cron/`, configure in `vercel.json`
- Error tracking: Sentry auto-initializes via config files at project root

## Rules

- Use `@/*` path alias for imports (points to `./src/*`)
- Always use App Router (never pages router)
- Never hardcode secrets — use environment variables
- Use TypeScript strict mode — no `any` types
- Don't install competing UI libraries (no Material UI, Chakra, etc.)
- Don't install `framer-motion` — use `motion` (the renamed package)
