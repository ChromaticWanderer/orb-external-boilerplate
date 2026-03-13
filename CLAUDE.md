# Project Name

> Replace this with your project's name and description.

## Tech Stack

- Next.js 16, React 19, TypeScript 5 (strict)
- Tailwind CSS 4 + shadcn/ui + @tabler/icons-react
- Supabase (standalone database) + Supabase Auth
- Stripe (optional, for payments)
- motion (Framer Motion v12) for animations
- @tanstack/react-query for server state

## Project Structure

- `src/app/(marketing)/` — Public pages (landing, about, pricing, contact)
- `src/app/(auth)/` — Auth pages (login, signup, callback) — optional, enable via NEXT_PUBLIC_ENABLE_AUTH
- `src/app/(app)/` — Authenticated app area (dashboard, settings) — optional
- `src/components/` — UI, marketing, layout, shared, and form components
- `src/lib/` — Supabase clients, Stripe helpers, SEO metadata, utilities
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

## Rules

- Use `@/*` path alias for imports (points to `./src/*`)
- Always use App Router (never pages router)
- Never hardcode secrets — use environment variables
- Use TypeScript strict mode — no `any` types
- Don't install competing UI libraries (no Material UI, Chakra, etc.)
- Don't install `framer-motion` — use `motion` (the renamed package)
