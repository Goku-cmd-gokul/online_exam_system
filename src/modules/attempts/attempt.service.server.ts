import { requireStudent, type Db } from "../shared/authz.server";
import { conflict, forbidden, notFound } from "../shared/errors.server";
import * as attemptModel from "./attempt.model.server";

type AnswerOption = "A" | "B" | "C" | "D";

export async function listStudentExams(db: Db, userId: string) {
  await requireStudent(db, userId);
  return attemptModel.studentExams(db);
}

export async function startAttempt(db: Db, userId: string, examId: string) {
  await requireStudent(db, userId);
  return attemptModel.startAttempt(db, examId);
}

/** Loads an attempt the caller owns, together with its questions (no correct answers). */
export async function getAttemptForStudent(db: Db, userId: string, attemptId: string) {
  await requireStudent(db, userId);
  const attempt = await attemptModel.findAttempt(db, attemptId);
  if (!attempt) throw notFound("Attempt not found");
  if (attempt.student_id !== userId) throw forbidden("This attempt belongs to another student");

  const [questions, answers] = await Promise.all([
    attemptModel.attemptQuestions(db, attemptId),
    attemptModel.findAnswers(db, attemptId),
  ]);

  const durationMinutes = attempt.exams?.duration_minutes ?? 0;
  const expiresAt = new Date(new Date(attempt.started_at).getTime() + durationMinutes * 60_000).toISOString();

  return { attempt, questions, answers, expiresAt, serverTime: new Date().toISOString() };
}

export async function getResult(db: Db, userId: string, attemptId: string) {
  await requireStudent(db, userId);
  const attempt = await attemptModel.findAttempt(db, attemptId);
  if (!attempt) throw notFound("Attempt not found");
  if (attempt.student_id !== userId) throw forbidden("This attempt belongs to another student");
  return attempt;
}

export async function saveAnswer(
  db: Db,
  userId: string,
  attemptId: string,
  questionId: string,
  selectedOption: AnswerOption,
) {
  await requireStudent(db, userId);
  const attempt = await attemptModel.findAttempt(db, attemptId);
  if (!attempt) throw notFound("Attempt not found");
  if (attempt.student_id !== userId) throw forbidden("This attempt belongs to another student");
  if (attempt.status === "SUBMITTED") throw conflict("This attempt has already been submitted");

  await attemptModel.upsertAnswers(db, attemptId, [{ questionId, selectedOption }]);
  return { attemptId, questionId };
}

/** Persists the final answer set and lets the database calculate the score. */
export async function submitAttempt(
  db: Db,
  userId: string,
  attemptId: string,
  answers: { questionId: string; selectedOption: AnswerOption }[],
) {
  await requireStudent(db, userId);
  const attempt = await attemptModel.findAttempt(db, attemptId);
  if (!attempt) throw notFound("Attempt not found");
  if (attempt.student_id !== userId) throw forbidden("This attempt belongs to another student");
  if (attempt.status === "SUBMITTED") throw conflict("This attempt has already been submitted");

  await attemptModel.upsertAnswers(db, attemptId, answers);
  const submitted = await attemptModel.submitAttempt(db, attemptId);
  const total = submitted.total_questions || 0;
  const score = submitted.score ?? 0;

  return {
    attemptId: submitted.id,
    score,
    totalQuestions: total,
    percentage: total > 0 ? Math.round((score / total) * 100) : 0,
    status: submitted.status,
  };
}