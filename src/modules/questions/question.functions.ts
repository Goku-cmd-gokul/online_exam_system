import { backendApi } from "@/lib/backend-api";

export type Question = {
  id: string;
  exam_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option?: "A" | "B" | "C" | "D";
  marks?: number;
  created_at?: string;
  updated_at?: string;
};

export type QuestionInput = {
  examId: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: "A" | "B" | "C" | "D";
  marks?: number;
};

export async function listQuestions(examId: string): Promise<Question[]> {
  return backendApi.get<Question[]>(`/questions/exam/${examId}`);
}

export async function createQuestion(
  input: QuestionInput,
): Promise<Question> {
  return backendApi.post<Question>("/questions", input);
}

export async function updateQuestion(
  id: string,
  input: Partial<QuestionInput>,
): Promise<Question> {
  return backendApi.put<Question>(`/questions/${id}`, input);
}

export async function deleteQuestion(
  id: string,
): Promise<{ id: string }> {
  return backendApi.delete<{ id: string }>(`/questions/${id}`);
}