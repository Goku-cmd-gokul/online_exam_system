import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Clock, Play } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { notifyError, unwrap } from "@/lib/api-client";
import { listStudentExams, startAttempt } from "@/modules/attempts/attempt.functions";

export const Route = createFileRoute("/_authenticated/student/")({
  head: () => ({
    meta: [
      { title: "My exams — ExamHub" },
      { name: "description", content: "View and take the online exams assigned to you." },
      { property: "og:title", content: "My exams — ExamHub" },
      { property: "og:description", content: "View and take the online exams assigned to you." },
    ],
  }),
  component: StudentExamsPage,
});

function StudentExamsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchExams = useServerFn(listStudentExams);
  const start = useServerFn(startAttempt);

  const exams = useQuery({ queryKey: ["student", "exams"], queryFn: () => unwrap(fetchExams()) });

  const startMutation = useMutation({
    mutationFn: (examId: string) => unwrap(start({ data: { examId } })),
    onSuccess: (attempt) => {
      queryClient.invalidateQueries({ queryKey: ["student", "exams"] });
      navigate({ to: "/student/attempt/$attemptId", params: { attemptId: attempt.id } });
    },
    onError: (error) => notifyError(error),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">My exams</h1>
        <p className="text-sm text-muted-foreground">Exams assigned to you by your administrator.</p>
      </div>

      {exams.data?.length === 0 && (
        <p className="text-sm text-muted-foreground">No exams have been assigned to you yet.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {exams.data?.map((exam) => (
          <Card key={exam.id}>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold">{exam.title}</h2>
                {exam.attempt_status === "SUBMITTED" && <Badge>Completed</Badge>}
                {exam.attempt_status === "IN_PROGRESS" && <Badge variant="secondary">In progress</Badge>}
              </div>
              <p className="text-sm text-muted-foreground">{exam.description}</p>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="size-3.5" /> {exam.duration_minutes} minutes · {exam.question_count} questions
              </p>

              {exam.attempt_status === "SUBMITTED" ? (
                <Button
                  variant="secondary"
                  onClick={() =>
                    navigate({
                      to: "/student/result/$attemptId",
                      params: { attemptId: exam.attempt_id! },
                    })
                  }
                >
                  View result ({exam.score}/{exam.total_questions})
                </Button>
              ) : (
                <Button
                  onClick={() =>
                    exam.attempt_id
                      ? navigate({
                          to: "/student/attempt/$attemptId",
                          params: { attemptId: exam.attempt_id },
                        })
                      : startMutation.mutate(exam.id)
                  }
                  disabled={startMutation.isPending}
                >
                  <Play className="size-4" /> {exam.attempt_id ? "Resume exam" : "Start exam"}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}