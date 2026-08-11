import { z } from "zod";

export const examStatusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

export const examInputSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(120),
  description: z.string().trim().max(1000).default(""),
  durationMinutes: z
    .number({ invalid_type_error: "Duration is required" })
    .int("Duration must be a whole number")
    .positive("Duration must be greater than 0")
    .max(600, "Duration cannot exceed 600 minutes"),
  status: examStatusSchema.default("DRAFT"),
});

export const examUpdateSchema = examInputSchema.extend({ id: z.string().uuid() });
export const examIdSchema = z.object({ id: z.string().uuid() });

export type ExamInput = z.infer<typeof examInputSchema>;
export type ExamUpdateInput = z.infer<typeof examUpdateSchema>;