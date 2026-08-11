import type { Db } from "../shared/authz.server";

type AnswerOption = "A" | "B" | "C" | "D";

export async function studentExams(db: Db) {
  const { data, error } = await db.rpc("get_student_exams");
  if (error) throw new Error(error.message);
  return data;
}

export async function startAttempt(db: Db, examId: string) {
  const { data, error } = await db.rpc("start_exam_attempt", { _exam_id: examId });
  if (error) throw new Error(error.message);
  return data;
}

export async function submitAttempt(db: Db, attemptId: string) {
  const { data, error } = await db.rpc("submit_exam_attempt", { _attempt_id: attemptId });
  if (error) throw new Error(error.message);
  return data;
}

export async function attemptQuestions(db: Db, attemptId: string) {
  const { data, error } = await db.rpc("get_attempt_questions", { _attempt_id: attemptId });
  if (error) throw new Error(error.message);
  return data;
}

export async function findAttempt(db: Db, attemptId: string) {
  const { data, error } = await db
    .from("exam_attempts")
    .select(
      "id, exam_id, student_id, score, total_questions, started_at, submitted_at, status, exams(title, duration_minutes)",
    )
    .eq("id", attemptId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function findAnswers(db: Db, attemptId: string) {
  const { data, error } = await db
    .from("attempt_answers")
    .select("question_id, selected_option")
    .eq("attempt_id", attemptId);
  if (error) throw new Error(error.message);
  return data;
}

export async function upsertAnswers(
  db: Db,
  attemptId: string,
  answers: { questionId: string; selectedOption: AnswerOption }[],
) {
  if (answers.length === 0) return;
  const { error } = await db.from("attempt_answers").upsert(
    answers.map((answer) => ({
      attempt_id: attemptId,
      question_id: answer.questionId,
      selected_option: answer.selectedOption,
    })),
    { onConflict: "attempt_id,question_id" },
  );
  if (error) throw new Error(error.message);
}