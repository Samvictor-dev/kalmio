import { z } from "zod";

export const departmentSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  description: z.string().trim().max(500).optional(),
});

export type DepartmentInput = z.infer<typeof departmentSchema>;
