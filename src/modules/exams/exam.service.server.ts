export type ExamStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type Exam = {
  id: string;
  title: string;
  description: string;
  duration_minutes: number;
  status: ExamStatus;
  question_count?: number;
  created_at?: string;
  updated_at?: string;
};

export type ExamInput = {
  title: string;
  description: string;
  durationMinutes: number;
  status: ExamStatus;
};

export type ExamUpdateInput = Partial<ExamInput>;