import type { Db } from "../shared/authz.server";

export async function countExams(db: Db) {
  const { count, error } = await db.from("exams").select("id", { count: "exact", head: true });
  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function countPublishedExams(db: Db) {
  const { count, error } = await db
    .from("exams")
    .select("id", { count: "exact", head: true })
    .eq("status", "PUBLISHED");
  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function countQuestions(db: Db) {
  const { count, error } = await db.from("questions").select("id", { count: "exact", head: true });
  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function countStudents(db: Db) {
  const { count, error } = await db
    .from("user_roles")
    .select("user_id", { count: "exact", head: true })
    .eq("role", "STUDENT");
  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function recentAttempts(db: Db, limit = 8) {
  const { data, error } = await db
    .from("exam_attempts")
    .select("id, student_id, score, total_questions, status, submitted_at, started_at, exams(title)")
    .order("started_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);

  const studentIds = [...new Set(data.map((row) => row.student_id))];
  if (studentIds.length === 0) return data.map((row) => ({ ...row, student: null }));

  const { data: profiles, error: profileError } = await db
    .from("profiles")
    .select("id, name, email")
    .in("id", studentIds);
  if (profileError) throw new Error(profileError.message);

  const byId = new Map(profiles.map((p) => [p.id, p]));
  return data.map((row) => ({ ...row, student: byId.get(row.student_id) ?? null }));
}

export async function submittedAttempts(db: Db) {
  const { data, error } = await db
    .from("exam_attempts")
    .select("score, total_questions")
    .eq("status", "SUBMITTED");
  if (error) throw new Error(error.message);
  return data;
}