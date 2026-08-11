import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

import { forbidden } from "./errors.server";

export type Db = SupabaseClient<Database>;
export type AppRole = Database["public"]["Enums"]["app_role"];

/** Reads the caller's roles from the database (never from client input). */
export async function getRoles(supabase: Db, userId: string): Promise<AppRole[]> {
  const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);
  if (error) return [];
  return data.map((row) => row.role);
}

export async function hasRole(supabase: Db, userId: string, role: AppRole): Promise<boolean> {
  const roles = await getRoles(supabase, userId);
  return roles.includes(role);
}

/** Throws 403 unless the caller holds the required role. */
export async function requireRole(supabase: Db, userId: string, role: AppRole): Promise<void> {
  if (!(await hasRole(supabase, userId, role))) {
    throw forbidden(`This action requires the ${role} role`);
  }
}

export const requireAdmin = (supabase: Db, userId: string) => requireRole(supabase, userId, "ADMIN");
export const requireStudent = (supabase: Db, userId: string) =>
  requireRole(supabase, userId, "STUDENT");