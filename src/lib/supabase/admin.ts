import { createServerClient } from "@supabase/ssr";

/**
 * Creates a Supabase admin client with service role key.
 * Bypasses RLS — use only in API routes and server-side operations.
 * Never expose to the client.
 */
export function createAdminClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        getAll() {
          return [];
        },
        setAll() {
          /* No-op — admin client doesn't need cookies */
        },
      },
    }
  );
}
