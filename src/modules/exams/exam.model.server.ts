import type { Db } from "../shared/authz.server";
import type { ExamInput } from "./exam.validators";

const EXAM_COLUMNS = "id, title, description, duration_minutes, status, created_by, created_at, updated_at";

export async function findAll(db: Db) {
  const { data, error } = await db.from("exams").select(EXAM_COLUMNS).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}

export async function findById(db: Db, id: string) {
  const { data, error } = await db.from("exams").select(EXAM_COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function insert(db: Db, input: ExamInput, createdBy: string) {
  const { data, error } = await db
    .from("exams")
    .insert({
      title: input.title,
      description: input.description,
      duration_minutes: input.durationMinutes,
      status: input.status,
      created_by: createdBy,
    })
    .select(EXAM_COLUMNS)
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function update(db: Db, id: string, input: ExamInput) {
  const { data, error } = await db
    .from("exams")
    .update({
      title: input.title,
      description: input.description,
      duration_minutes: input.durationMinutes,
      status: input.status,
    })
    .eq("id", id)
    .select(EXAM_COLUMNS)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function remove(db: Db, id: string) {
  const { error } = await db.from("exams").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function countQuestionsByExam(db: Db, examIds: string[]) {
  if (examIds.length === 0) return new Map<string, number>();
  const { data, error } = await db.from("questions").select("exam_id").in("exam_id", examIds);
  if (error) throw new Error(error.message);
  const counts = new Map<string, number>();
  for (const row of data) counts.set(row.exam_id, (counts.get(row.exam_id) ?? 0) + 1);
  return counts;
}