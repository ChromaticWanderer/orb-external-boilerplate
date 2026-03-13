# orb-external-boilerplate

External boilerplate for public-facing apps, SaaS products, and marketing sites.

## Quick Start

```bash
# Clone and rename
cp -r Projects/Tools/orb-external-boilerplate Projects/Apps/my-new-app
cd Projects/Apps/my-new-app

# Clean git history
rm -rf .git
git init

# Install dependencies
npm install

# Copy env template and configure
cp .env.local.example .env.local

# Start dev server
npm run dev
```

## Configuration

Edit these files for your project:

| File | What to Change |
|------|---------------|
| `package.json` | `name`, `description` |
| `.env.local` | Supabase URL/keys, Stripe keys (optional) |
| `CLAUDE.md` | Project name, description, app-specific context |
| `src/lib/seo/metadata.ts` | Site name, description, URL |
| `next.config.ts` | Remote image domains if needed |

## Optional Features

### Auth (Supabase Auth)
1. Set `NEXT_PUBLIC_ENABLE_AUTH=true` in `.env.local`
2. Configure Supabase Auth providers in the Supabase dashboard
3. The `(auth)` and `(app)` route groups are ready to use

### Stripe Payments
1. Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in `.env.local`
2. The webhook handler at `api/webhooks/stripe/route.ts` is ready
3. Wire up checkout in your UI using helpers in `lib/stripe/`

### Testing (Vitest + Testing Library)
- Run `npm test` for a single run, `npm run test:watch` for watch mode
- Tests live in `src/__tests__/` — see `example.test.tsx` for a starter
- Config in `vitest.config.ts`, setup in `src/__tests__/setup.ts`

### CI/CD (GitHub Actions)
- Pipeline at `.github/workflows/ci.yml` runs lint, type-check, build, and test
- Triggers on push to main and on PRs
- Set Supabase env vars as GitHub secrets for the build step

### Rate Limiting (Upstash)
1. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in `.env.local`
2. Wrap API routes with `withRateLimit` from `lib/rate-limit.ts`

### Email (Resend)
1. Set `RESEND_API_KEY` and `EMAIL_FROM` in `.env.local`
2. Use helpers in `lib/email/templates.ts`: `sendWelcomeEmail`, `sendVerificationEmail`, `sendPasswordResetEmail`

### Error Tracking (Sentry)
1. Set `NEXT_PUBLIC_SENTRY_DSN` in `.env.local`
2. Optionally set `SENTRY_AUTH_TOKEN` for source map uploads
3. Config files: `sentry.client.config.ts`, `sentry.server.config.ts`, `sentry.edge.config.ts`
4. Global error boundary at `src/app/global-error.tsx`

### File Upload (S3-compatible)
1. Set `S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, and optionally `S3_ENDPOINT` in `.env.local`
2. API route at `api/upload` generates presigned PUT URLs
3. Use the `<FileUpload />` component from `components/shared/file-upload.tsx`

### Cron Jobs (Vercel Cron)
1. Set `CRON_SECRET` in `.env.local`
2. Configure schedules in `vercel.json`
3. Example handler at `api/cron/daily-cleanup`

### PDF Generation
- Use `generateInvoicePdf` from `lib/pdf/generate.ts`
- Invoice template at `lib/pdf/templates/report-template.tsx`
- Example API route at `api/reports`

### Audit Logging
1. Run the migration at `supabase/migrations/00001_audit_logs.sql`
2. Use `logAuditEvent` from `lib/audit/logger.ts`
3. RLS restricts reads to the owning user

### PWA Support
1. Update `public/manifest.json` with your app name and theme color
2. Add icon files to `public/icons/` (192x192 and 512x512 PNG)
3. PWA is auto-disabled in development
