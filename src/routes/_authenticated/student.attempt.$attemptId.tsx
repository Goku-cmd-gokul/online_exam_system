import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Clock } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { notifyError, unwrap } from "@/lib/api-client";
import { getAttempt, submitAttempt } from "@/modules/attempts/attempt.functions";

type Option = "A" | "B" | "C" | "D";

export const Route = createFileRoute("/_authenticated/student/attempt/$attemptId")({
  head: () => ({
    meta: [
      { title: "Take exam — ExamHub" },
      { name: "description", content: "Answer the exam questions before the timer runs out." },
      { property: "og:title", content: "Take exam — ExamHub" },
      { property: "og:description", content: "Answer the exam questions before the timer runs out." },
    ],
  }),
  component: AttemptPage,
});

function AttemptPage() {
  const { attemptId } = Route.useParams();
  const navigate = useNavigate();
  const fetchAttempt = useServerFn(getAttempt);
  const submit = useServerFn(submitAttempt);

  const [answers, setAnswers] = useState<Record<string, Option>>({});
  const [remaining, setRemaining] = useState<number | null>(null);

  const attempt = useQuery({
    queryKey: ["attempt", attemptId],
    queryFn: () => unwrap(fetchAttempt({ data: { attemptId } })),
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!attempt.data) return;
    setAnswers(
      Object.fromEntries(
        attempt.data.answers.map((answer) => [answer.question_id, answer.selected_option as Option]),
      ),
    );
  }, [attempt.data]);

  const expiresAt = useMemo(
    () => (attempt.data ? new Date(attempt.data.expiresAt).getTime() : null),
    [attempt.data],
  );

  const submitMutation = useMutation({
    mutationFn: (auto: boolean) =>
      unwrap(
        submit({
          data: {
            attemptId,
            answers: Object.entries(answers).map(([questionId, selectedOption]) => ({
              questionId,
              selectedOption,
            })),
          },
        }),
      ).then((result) => ({ result, auto })),
    onSuccess: ({ auto }) => {
      toast.success(auto ? "Time is up — exam submitted" : "Exam submitted");
      navigate({ to: "/student/result/$attemptId", params: { attemptId } });
    },
    onError: (error) => notifyError(error),
  });

  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => {
      const left = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0 && !submitMutation.isPending) submitMutation.mutate(true);
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expiresAt]);

  if (attempt.isLoading) return <p className="text-sm text-muted-foreground">Loading exam…</p>;
  if (attempt.isError) return <p className="text-sm text-destructive">{(attempt.error as Error).message}</p>;

  const minutes = remaining !== null ? Math.floor(remaining / 60) : 0;
  const seconds = remaining !== null ? remaining % 60 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{attempt.data?.attempt.exams?.title}</h1>
          <p className="text-sm text-muted-foreground">
            {attempt.data?.questions.length} questions · answer all before time runs out
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-display text-lg font-semibold">
          <Clock className="size-5 text-accent" />
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>
      </div>

      <div className="space-y-4">
        {attempt.data?.questions.map((question, index) => (
          <Card key={question.id}>
            <CardContent className="space-y-3 p-5">
              <p className="font-medium">
                {index + 1}. {question.question_text}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ["A", question.option_a],
                    ["B", question.option_b],
                    ["C", question.option_c],
                    ["D", question.option_d],
                  ] as [Option, string][]
                ).map(([letter, text]) => {
                  const selected = answers[question.id] === letter;
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => setAnswers({ ...answers, [question.id]: letter })}
                      className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                        selected
                          ? "border-accent bg-accent/15 font-medium"
                          : "border-border hover:bg-secondary"
                      }`}
                    >
                      <span className="mr-2 font-semibold">{letter}.</span>
                      {text}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button size="lg" onClick={() => submitMutation.mutate(false)} disabled={submitMutation.isPending}>
        Submit exam
      </Button>
    </div>
  );
}