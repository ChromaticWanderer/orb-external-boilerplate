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
