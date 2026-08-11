import { requireAdmin, type Db } from "../shared/authz.server";
import * as dashboardModel from "./dashboard.model.server";

export async function adminOverview(db: Db, userId: string) {
  await requireAdmin(db, userId);

  const [totalExams, publishedExams, totalQuestions, totalStudents, attempts, recent] = await Promise.all([
    dashboardModel.countExams(db),
    dashboardModel.countPublishedExams(db),
    dashboardModel.countQuestions(db),
    dashboardModel.countStudents(db),
    dashboardModel.submittedAttempts(db),
    dashboardModel.recentAttempts(db),
  ]);

  const graded = attempts.filter((a) => (a.total_questions ?? 0) > 0);
  const averageScore =
    graded.length > 0
      ? Math.round(
          graded.reduce((sum, a) => sum + ((a.score ?? 0) / (a.total_questions || 1)) * 100, 0) / graded.length,
        )
      : 0;

  return {
    totalExams,
    publishedExams,
    totalQuestions,
    totalStudents,
    totalAttempts: attempts.length,
    averageScore,
    recentAttempts: recent,
  };
}