import type { Db } from "../shared/authz.server";
import type { QuestionInput } from "./question.validators";

const COLUMNS =
  "id, exam_id, question_text, option_a, option_b, option_c, option_d, correct_answer, created_at, updated_at";

export async function findByExam(db: Db, examId: string) {
  const { data, error } = await db
    .from("questions")
    .select(COLUMNS)
    .eq("exam_id", examId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return data;
}

export async function findById(db: Db, id: string) {
  const { data, error } = await db.from("questions").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

function toRow(input: QuestionInput) {
  return {
    exam_id: input.examId,
    question_text: input.questionText,
    option_a: input.optionA,
    option_b: input.optionB,
    option_c: input.optionC,
    option_d: input.optionD,
    correct_answer: input.correctAnswer,
  };
}

export async function insert(db: Db, input: QuestionInput) {
  const { data, error } = await db.from("questions").insert(toRow(input)).select(COLUMNS).single();
  if (error) throw new Error(error.message);
  return data;
}

export async function update(db: Db, id: string, input: QuestionInput) {
  const { data, error } = await db.from("questions").update(toRow(input)).eq("id", id).select(COLUMNS).maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function remove(db: Db, id: string) {
  const { error } = await db.from("questions").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function countAll(db: Db) {
  const { count, error } = await db.from("questions").select("id", { count: "exact", head: true });
  if (error) throw new Error(error.message);
  return count ?? 0;
}