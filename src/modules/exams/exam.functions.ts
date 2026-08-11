import { backendApi } from "@/lib/backend-api";

export type Exam = {
  id: string;
  title: string;
  description: string;
  duration_minutes: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  created_at?: string;
  updated_at?: string;
  question_count?: number;
};

export type ExamInput = {
  title: string;
  description: string;
  durationMinutes: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

export async function listExams(): Promise<Exam[]> {
  return backendApi.get<Exam[]>("/exams");
}

export async function getExam(id: string): Promise<Exam> {
  return backendApi.get<Exam>(`/exams/${id}`);
}

export async function createExam(input: ExamInput): Promise<Exam> {
  return backendApi.post<Exam>("/exams", input);
}

export async function updateExam(
  id: string,
  input: Partial<ExamInput>,
): Promise<Exam> {
  return backendApi.put<Exam>(`/exams/${id}`, input);
}

export async function deleteExam(id: string): Promise<{ id: string }> {
  return backendApi.delete<{ id: string }>(`/exams/${id}`);
}