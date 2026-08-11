import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { unwrap } from "@/lib/api-client";
import { getAttemptResult } from "@/modules/attempts/attempt.functions";

export const Route = createFileRoute("/_authenticated/student/result/$attemptId")({
  head: () => ({
    meta: [
      { title: "Exam result — ExamHub" },
      { name: "description", content: "See your score for the exam you submitted." },
      { property: "og:title", content: "Exam result — ExamHub" },
      { property: "og:description", content: "See your score for the exam you submitted." },
    ],
  }),
  component: ResultPage,
});

function ResultPage() {
  const { attemptId } = Route.useParams();
  const fetchResult = useServerFn(getAttemptResult);
  const result = useQuery({
    queryKey: ["result", attemptId],
    queryFn: () => unwrap(fetchResult({ data: { attemptId } })),
  });

  const score = result.data?.score ?? 0;
  const total = result.data?.total_questions ?? 0;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-2xl font-semibold">{result.data?.exams?.title ?? "Exam"} result</h1>
      <Card>
        <CardContent className="space-y-4 p-6 text-center">
          <div className="font-display text-5xl font-semibold">{percentage}%</div>
          <p className="text-sm text-muted-foreground">
            You answered {score} out of {total} questions correctly.
          </p>
          <Progress value={percentage} />
        </CardContent>
      </Card>
      <Button asChild variant="secondary">
        <Link to="/student">Back to my exams</Link>
      </Button>
    </div>
  );
}