import { z } from "zod";

export const studentSearchSchema = z.object({
  search: z.string().trim().max(100).optional(),
});

export const studentIdSchema = z.object({ id: z.string().uuid() });

export const examAccessQuerySchema = z.object({ examId: z.string().uuid() });

export const examAccessAssignSchema = z.object({
  examId: z.string().uuid(),
  studentIds: z.array(z.string().uuid()).max(500),
});

export const examAccessRevokeSchema = z.object({
  examId: z.string().uuid(),
  studentId: z.string().uuid(),
});