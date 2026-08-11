import { requireAdmin, type Db } from "../shared/authz.server";
import { notFound } from "../shared/errors.server";
import * as questionModel from "./question.model.server";
import type { QuestionInput } from "./question.validators";

export async function listByExam(db: Db, userId: string, examId: string) {
  await requireAdmin(db, userId);
  return questionModel.findByExam(db, examId);
}

export async function createQuestion(db: Db, userId: string, input: QuestionInput) {
  await requireAdmin(db, userId);
  const { data, error } = await db.from("exams").select("id").eq("id", input.examId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw notFound("Exam not found");
  return questionModel.insert(db, input);
}

export async function updateQuestion(db: Db, userId: string, id: string, input: QuestionInput) {
  await requireAdmin(db, userId);
  const question = await questionModel.update(db, id, input);
  if (!question) throw notFound("Question not found");
  return question;
}

export async function deleteQuestion(db: Db, userId: string, id: string) {
  await requireAdmin(db, userId);
  const existing = await questionModel.findById(db, id);
  if (!existing) throw notFound("Question not found");
  await questionModel.remove(db, id);
  return { id };
}