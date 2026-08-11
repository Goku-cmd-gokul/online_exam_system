import { createFileRoute } from "@tanstack/react-router";

type SeedUser = { email: string; password: string; name: string; role: "ADMIN" | "STUDENT" };

const SEED_USERS: SeedUser[] = [
  { email: "admin@exam.dev", password: "Admin@12345", name: "System Administrator", role: "ADMIN" },
  { email: "student1@exam.dev", password: "Student@12345", name: "Aarav Sharma", role: "STUDENT" },
  { email: "student2@exam.dev", password: "Student@12345", name: "Meera Iyer", role: "STUDENT" },
  { email: "student3@exam.dev", password: "Student@12345", name: "Rohan Verma", role: "STUDENT" },
];

/**
 * One-time seeding endpoint. It refuses to run once an ADMIN already exists,
 * so it can never be used to create privileged accounts on a live database.
 */
export const Route = createFileRoute("/api/public/seed")({
  server: {
    handlers: {
      POST: async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const { count, error: countError } = await supabaseAdmin
          .from("user_roles")
          .select("user_id", { count: "exact", head: true })
          .eq("role", "ADMIN");
        if (countError) {
          return Response.json({ success: false, message: countError.message }, { status: 500 });
        }
        if ((count ?? 0) > 0) {
          return Response.json(
            { success: false, message: "Seeding is disabled: an administrator already exists." },
            { status: 409 },
          );
        }

        const created: string[] = [];
        for (const user of SEED_USERS) {
          const { data, error } = await supabaseAdmin.auth.admin.createUser({
            email: user.email,
            password: user.password,
            email_confirm: true,
            user_metadata: { name: user.name },
          });
          if (error || !data.user) {
            return Response.json(
              { success: false, message: `Could not create ${user.email}: ${error?.message}` },
              { status: 500 },
            );
          }

          await supabaseAdmin
            .from("profiles")
            .upsert({ id: data.user.id, name: user.name, email: user.email });
          await supabaseAdmin
            .from("user_roles")
            .upsert({ user_id: data.user.id, role: user.role }, { onConflict: "user_id,role" });
          created.push(user.email);
        }

        return Response.json({ success: true, message: "Seed data created", data: { created } });
      },
    },
  },
});