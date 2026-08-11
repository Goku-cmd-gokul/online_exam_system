import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, FileQuestion, Percent, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { unwrap } from "@/lib/api-client";
import { getAdminOverview } from "@/modules/dashboard/dashboard.functions";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "Admin dashboard — ExamHub" },
      { name: "description", content: "Overview of exams, questions, students and recent exam attempts." },
      { property: "og:title", content: "Admin dashboard — ExamHub" },
      { property: "og:description", content: "Track exam activity and student performance at a glance." },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const fetchOverview = useServerFn(getAdminOverview);
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: () => unwrap(fetchOverview()),
  });

  const stats = [
    { label: "Exams", value: data?.totalExams ?? 0, icon: BookOpen, hint: `${data?.publishedExams ?? 0} published` },
    { label: "Questions", value: data?.totalQuestions ?? 0, icon: FileQuestion, hint: "across all exams" },
    { label: "Students", value: data?.totalStudents ?? 0, icon: Users, hint: "registered accounts" },
    { label: "Average score", value: `${data?.averageScore ?? 0}%`, icon: Percent, hint: `${data?.totalAttempts ?? 0} submissions` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Live overview of your examination platform.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className="size-4 text-accent" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="font-display text-3xl font-semibold">{stat.value}</div>
              )}
              <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent attempts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <Skeleton className="h-24 w-full" />}
          {!isLoading && (data?.recentAttempts.length ?? 0) === 0 && (
            <p className="text-sm text-muted-foreground">No exam attempts yet.</p>
          )}
          {data?.recentAttempts.map((attempt) => (
            <div
              key={attempt.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3"
            >
              <div>
                <div className="text-sm font-medium">{attempt.student?.name ?? "Unknown student"}</div>
                <div className="text-xs text-muted-foreground">{attempt.exams?.title}</div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={attempt.status === "SUBMITTED" ? "default" : "secondary"}>
                  {attempt.status === "SUBMITTED" ? "Submitted" : "In progress"}
                </Badge>
                <span className="text-sm font-semibold">
                  {attempt.status === "SUBMITTED"
                    ? `${attempt.score ?? 0}/${attempt.total_questions ?? 0}`
                    : "—"}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}