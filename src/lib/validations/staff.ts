import { z } from "zod";

export const staffSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email"),
  role: z.string().trim().min(1, "Job title is required").max(80),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  departmentId: z.string().optional(),
});

export type StaffInput = z.infer<typeof staffSchema>;
