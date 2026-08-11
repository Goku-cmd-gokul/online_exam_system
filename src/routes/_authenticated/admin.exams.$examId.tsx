import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { notifyError, unwrap } from "@/lib/api-client";
import { getExam } from "@/modules/exams/exam.functions";
import { createQuestion, deleteQuestion, listQuestions } from "@/modules/questions/question.functions";
import { assignExamAccess, getExamAccess } from "@/modules/students/student.functions";

export const Route = createFileRoute("/_authenticated/admin/exams/$examId")({
  head: () => ({
    meta: [
      { title: "Exam builder — ExamHub" },
      { name: "description", content: "Add MCQ questions and assign students to this exam." },
      { property: "og:title", content: "Exam builder — ExamHub" },
      { property: "og:description", content: "Add MCQ questions and assign students to this exam." },
    ],
  }),
  component: ExamDetailPage,
});

type QuestionForm = {
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
};

const EMPTY: QuestionForm = {
  questionText: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctAnswer: "A",
};

function ExamDetailPage() {
  const { examId } = Route.useParams();
  const queryClient = useQueryClient();

  const fetchExam = useServerFn(getExam);
  const fetchQuestions = useServerFn(listQuestions);
  const addQuestion = useServerFn(createQuestion);
  const removeQuestion = useServerFn(deleteQuestion);
  const fetchAccess = useServerFn(getExamAccess);
  const saveAccess = useServerFn(assignExamAccess);

  const [form, setForm] = useState<QuestionForm>(EMPTY);

  const exam = useQuery({ queryKey: ["exam", examId], queryFn: () => unwrap(fetchExam({ data: { id: examId } })) });
  const questions = useQuery({
    queryKey: ["questions", examId],
    queryFn: () => unwrap(fetchQuestions({ data: { examId } })),
  });
  const access = useQuery({
    queryKey: ["access", examId],
    queryFn: () => unwrap(fetchAccess({ data: { examId } })),
  });

  const createMutation = useMutation({
    mutationFn: () => unwrap(addQuestion({ data: { examId, ...form } })),
    onSuccess: () => {
      toast.success("Question added");
      setForm(EMPTY);
      queryClient.invalidateQueries({ queryKey: ["questions", examId] });
    },
    onError: (error) => notifyError(error),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => unwrap(removeQuestion({ data: { id } })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["questions", examId] }),
    onError: (error) => notifyError(error),
  });

  const accessMutation = useMutation({
    mutationFn: (studentIds: string[]) => unwrap(saveAccess({ data: { examId, studentIds } })),
    onSuccess: () => {
      toast.success("Access updated");
      queryClient.invalidateQueries({ queryKey: ["access", examId] });
    },
    onError: (error) => notifyError(error),
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">{exam.data?.title ?? "Exam"}</h1>
        <p className="text-sm text-muted-foreground">
          {exam.data?.duration_minutes} minutes · {questions.data?.length ?? 0} questions
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-3">
          {questions.data?.map((question, index) => (
            <Card key={question.id}>
              <CardContent className="flex items-start justify-between gap-4 p-4">
                <div>
                  <p className="font-medium">
                    {index + 1}. {question.question_text}
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <li>A. {question.option_a}</li>
                    <li>B. {question.option_b}</li>
                    <li>C. {question.option_c}</li>
                    <li>D. {question.option_d}</li>
                  </ul>
                  <p className="mt-2 text-xs font-medium text-success">
                    Correct answer: {question.correct_answer}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => deleteMutation.mutate(question.id)}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </CardContent>
            </Card>
          ))}
          {questions.data?.length === 0 && (
            <p className="text-sm text-muted-foreground">No questions yet.</p>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-3 p-5">
              <h2 className="font-semibold">Add question</h2>
              <form
                className="space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  createMutation.mutate();
                }}
              >
                <div className="space-y-1.5">
                  <Label htmlFor="q">Question</Label>
                  <Textarea
                    id="q"
                    value={form.questionText}
                    maxLength={1000}
                    onChange={(e) => setForm({ ...form, questionText: e.target.value })}
                  />
                </div>
                {(["A", "B", "C", "D"] as const).map((letter) => {
                  const key = `option${letter}` as "optionA" | "optionB" | "optionC" | "optionD";
                  return (
                    <div key={letter} className="space-y-1.5">
                      <Label htmlFor={key}>Option {letter}</Label>
                      <Input
                        id={key}
                        value={form[key]}
                        maxLength={300}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      />
                    </div>
                  );
                })}
                <div className="space-y-1.5">
                  <Label>Correct answer</Label>
                  <Select
                    value={form.correctAnswer}
                    onValueChange={(value) =>
                      setForm({ ...form, correctAnswer: value as "A" | "B" | "C" | "D" })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(["A", "B", "C", "D"] as const).map((letter) => (
                        <SelectItem key={letter} value={letter}>
                          {letter}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" className="w-full" disabled={createMutation.isPending}>
                  <Plus className="size-4" /> Add question
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-5">
              <h2 className="font-semibold">Student access</h2>
              {access.data?.students.map((student) => {
                const assigned = access.data.assignedStudentIds.includes(student.id);
                return (
                  <label key={student.id} className="flex items-center gap-3 text-sm">
                    <Checkbox
                      checked={assigned}
                      disabled={assigned || accessMutation.isPending}
                      onCheckedChange={() => accessMutation.mutate([student.id])}
                    />
                    <span>
                      {student.name}
                      <span className="block text-xs text-muted-foreground">{student.email}</span>
                    </span>
                  </label>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}