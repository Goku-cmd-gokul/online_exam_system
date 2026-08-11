import type { Db } from "../shared/authz.server";

/** Returns every account that holds the STUDENT role (never password data). */
export async function findStudents(db: Db, search?: string) {
  const { data: roleRows, error: roleError } = await db
    .from("user_roles")
    .select("user_id")
    .eq("role", "STUDENT");
  if (roleError) throw new Error(roleError.message);

  const ids = roleRows.map((row) => row.user_id);
  if (ids.length === 0) return [];

  let query = db.from("profiles").select("id, name, email, created_at").in("id", ids);
  if (search && search.trim().length > 0) {
    const term = `%${search.trim()}%`;
    query = query.or(`name.ilike.${term},email.ilike.${term}`);
  }

  const { data, error } = await query.order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return data;
}

export async function findStudentById(db: Db, id: string) {
  const { data, error } = await db
    .from("profiles")
    .select("id, name, email, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function findAccessByExam(db: Db, examId: string) {
  const { data, error } = await db.from("exam_access").select("student_id").eq("exam_id", examId);
  if (error) throw new Error(error.message);
  return data.map((row) => row.student_id);
}

export async function grantAccess(db: Db, examId: string, studentIds: string[]) {
  if (studentIds.length === 0) return;
  const { error } = await db
    .from("exam_access")
    .upsert(
      studentIds.map((studentId) => ({ exam_id: examId, student_id: studentId })),
      { onConflict: "exam_id,student_id", ignoreDuplicates: true },
    );
  if (error) throw new Error(error.message);
}

export async function revokeAccess(db: Db, examId: string, studentId: string) {
  const { error } = await db
    .from("exam_access")
    .delete()
    .eq("exam_id", examId)
    .eq("student_id", studentId);
  if (error) throw new Error(error.message);
}

export async function attemptsByStudent(db: Db, studentId: string) {
  const { data, error } = await db
    .from("exam_attempts")
    .select("id, score, total_questions, status, started_at, submitted_at, exams(title)")
    .eq("student_id", studentId)
    .order("started_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}