import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Get the currently authenticated user, or null if not logged in.
 */
export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

/**
 * Require an authenticated user. Redirects to /login if not authenticated.
 * Use in Server Components and Server Actions for protected pages.
 */
export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

/**
 * Sign out the current user and redirect to the home page.
 */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
