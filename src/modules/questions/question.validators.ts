import { z } from "zod";

export const answerOptionSchema = z.enum(["A", "B", "C", "D"]);

export const questionInputSchema = z.object({
  examId: z.string().uuid("An exam must be selected"),
  questionText: z.string().trim().min(5, "Question must be at least 5 characters").max(1000),
  optionA: z.string().trim().min(1, "Option A is required").max(300),
  optionB: z.string().trim().min(1, "Option B is required").max(300),
  optionC: z.string().trim().min(1, "Option C is required").max(300),
  optionD: z.string().trim().min(1, "Option D is required").max(300),
  correctAnswer: answerOptionSchema,
});

export const questionUpdateSchema = questionInputSchema.extend({ id: z.string().uuid() });
export const questionIdSchema = z.object({ id: z.string().uuid() });
export const examScopeSchema = z.object({ examId: z.string().uuid() });

export type QuestionInput = z.infer<typeof questionInputSchema>;