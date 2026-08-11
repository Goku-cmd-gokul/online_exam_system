import { requireAdmin, type Db } from "../shared/authz.server";
import { notFound } from "../shared/errors.server";
import * as studentModel from "./student.model.server";

export async function listStudents(db: Db, userId: string, search?: string) {
  await requireAdmin(db, userId);
  return studentModel.findStudents(db, search);
}

export async function getStudent(db: Db, userId: string, id: string) {
  await requireAdmin(db, userId);
  const student = await studentModel.findStudentById(db, id);
  if (!student) throw notFound("Student not found");
  const attempts = await studentModel.attemptsByStudent(db, id);
  return { ...student, attempts };
}

export async function listExamAccess(db: Db, userId: string, examId: string) {
  await requireAdmin(db, userId);
  const [students, assigned] = await Promise.all([
    studentModel.findStudents(db),
    studentModel.findAccessByExam(db, examId),
  ]);
  return { students, assignedStudentIds: assigned };
}

export async function assignAccess(db: Db, userId: string, examId: string, studentIds: string[]) {
  await requireAdmin(db, userId);
  await studentModel.grantAccess(db, examId, studentIds);
  return { examId, assigned: studentIds.length };
}

export async function revokeAccess(db: Db, userId: string, examId: string, studentId: string) {
  await requireAdmin(db, userId);
  await studentModel.revokeAccess(db, examId, studentId);
  return { examId, studentId };
}