import { backendApi } from "@/lib/backend-api";

export type StudentExam = {
  id: string;
  title: string;
  description?: string;
  duration_minutes: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  question_count?: number;
};

export type Attempt = {
  id: string;
  exam_id: string;
  student_id?: string;
  status?: string;
  score?: number;
  total_questions?: number;
  started_at?: string;
  submitted_at?: string;
  expiresAt?: string;
  answers?: AttemptAnswer[];
  questions?: Question[];
  attempt?: {
    exams?: {
      title?: string;
    };
  };
};

export type AttemptAnswer = {
  question_id: string;
  selected_option: string | null;
};

export type Question = {
  id: string;
  exam_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option?: string;
  marks?: number;
};

export type StartAttemptResponse = {
  id: string;
  exam_id: string;
  status?: string;
  expiresAt?: string;
};

export type SaveAnswerInput = {
  questionId: string;
  selectedOption: string;
};

export type SubmitAttemptResponse = {
  id: string;
  score: number;
  total_questions: number;
};

export async function listStudentExams(): Promise<StudentExam[]> {
  return backendApi.get<StudentExam[]>("/attempts/exams");
}

export async function startAttempt(
  examId: string,
): Promise<StartAttemptResponse> {
  return backendApi.post<StartAttemptResponse>(
    `/attempts/exams/${examId}/start`,
  );
}

export async function getAttempt(
  attemptId: string,
): Promise<Attempt> {
  return backendApi.get<Attempt>(`/attempts/${attemptId}`);
}

export async function getResult(
  attemptId: string,
): Promise<SubmitAttemptResponse> {
  return backendApi.get<SubmitAttemptResponse>(
    `/attempts/${attemptId}/result`,
  );
}

export async function saveAnswer(
  attemptId: string,
  input: SaveAnswerInput,
): Promise<AttemptAnswer> {
  return backendApi.post<AttemptAnswer>(
    `/attempts/${attemptId}/answers`,
    input,
  );
}

export async function submitAttempt(
  attemptId: string,
  answers: AttemptAnswer[],
): Promise<SubmitAttemptResponse> {
  return backendApi.post<SubmitAttemptResponse>(
    `/attempts/${attemptId}/submit`,
    { answers },
  );
}