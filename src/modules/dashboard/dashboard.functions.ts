import { backendApi } from "@/lib/backend-api";

export type RecentAttempt = {
  id: string;
  student_id: string;
  exam_id: string;
  score: number | null;
  total_questions: number | null;
  submitted_at: string | null;
  student?: {
    id: string;
    name: string;
    email: string;
  } | null;
};

export type AdminOverview = {
  totalExams: number;
  publishedExams: number;
  totalStudents: number;
  totalAttempts: number;
  averageScore: number;
  recentAttempts: RecentAttempt[];
};

export async function getAdminOverview(): Promise<AdminOverview> {
  return backendApi.get<AdminOverview>("/dashboard/admin");
}