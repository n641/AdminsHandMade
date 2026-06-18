import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { parseRole, type Role } from "../types";

/**
 * Single boundary between the app and Supabase auth. Every call returns plain
 * data or throws, so callers (TanStack-free mutations in the auth hooks) handle
 * one error shape. Keep all auth/Supabase coupling in this file.
 */

export async function signIn(
  email: string,
  password: string,
): Promise<Session> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  if (!data.session) throw new Error("No session returned from sign-in.");
  return data.session;
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/**
 * Authorisation source of truth: the RLS-protected `profiles.role` column,
 * keyed by the auth user id. This is intentionally the *only* place that reads
 * the role — swap the query here if the backend moves it (e.g. to an
 * `app_metadata` JWT claim or a `user_roles` table). Never trust
 * `user_metadata`, which is client-writable.
 */
export async function getUserRole(userId: string): Promise<Role | null> {
  const { data, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;
  return parseRole(data?.role);
}

/** Sends the "reset your password" email. `redirectTo` must be allow-listed in Supabase. */
export async function requestPasswordReset(
  email: string,
  redirectTo: string,
): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });
  if (error) throw error;
}

/** Sets a new password for the user in the current (recovery) session. */
export async function updatePassword(password: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}
