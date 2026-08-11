import { getRoles, type Db } from "../shared/authz.server";
import { notFound } from "../shared/errors.server";

/** Returns the caller's own profile plus the roles stored server side. */
export async function getCurrentUser(db: Db, userId: string) {
  const { data, error } = await db
    .from("profiles")
    .select("id, name, email, created_at")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw notFound("Profile not found");

  const roles = await getRoles(db, userId);
  return { ...data, roles, isAdmin: roles.includes("ADMIN"), isStudent: roles.includes("STUDENT") };
}