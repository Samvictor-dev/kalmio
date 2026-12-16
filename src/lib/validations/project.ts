import { z } from "zod";

const dateSchema = z.coerce.date().optional();

export const projectSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(120),
    description: z.string().trim().max(1000).optional().or(z.literal("")),
    status: z
      .enum(["PLANNED", "IN_PROGRESS", "ON_HOLD", "COMPLETED"])
      .default("PLANNED"),
    startDate: dateSchema,
    endDate: dateSchema,
  })
  .refine((d) => !d.startDate || !d.endDate || d.endDate >= d.startDate, {
    message: "End date must be after start date",
    path: ["endDate"],
  });

export const phaseSchema = z
  .object({
    name: z.string().trim().min(1, "Phase name is required").max(120),
    description: z.string().trim().max(500).optional().or(z.literal("")),
    status: z
      .enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED"])
      .default("NOT_STARTED"),
    startDate: dateSchema,
    endDate: dateSchema,
  })
  .refine((d) => !d.startDate || !d.endDate || d.endDate >= d.startDate, {
    message: "End date must be after start date",
    path: ["endDate"],
  });

export type ProjectInput = z.infer<typeof projectSchema>;
export type PhaseInput = z.infer<typeof phaseSchema>;
export type ProjectFormValues = z.input<typeof projectSchema>;
export type PhaseFormValues = z.input<typeof phaseSchema>;
