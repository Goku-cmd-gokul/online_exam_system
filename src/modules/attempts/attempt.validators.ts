import { z } from "zod";

import { answerOptionSchema } from "../questions/question.validators";

export const startAttemptSchema = z.object({ examId: z.string().uuid() });
export const attemptIdSchema = z.object({ attemptId: z.string().uuid() });

export const saveAnswerSchema = z.object({
  attemptId: z.string().uuid(),
  questionId: z.string().uuid(),
  selectedOption: answerOptionSchema,
});

export const submitAttemptSchema = z.object({
  attemptId: z.string().uuid(),
  answers: z
    .array(z.object({ questionId: z.string().uuid(), selectedOption: answerOptionSchema }))
    .max(500),
});