import { z } from "zod";

export const rsvpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter your name (at least 2 characters).")
      .max(100, "Name is too long."),
    attendance: z.enum(["yes", "no"], {
      error: "Please select your attendance status.",
    }),
    notes: z
      .string()
      .trim()
      .max(500, "Notes must be 500 characters or fewer.")
      .optional()
      .default(""),
    submissionId: z.string().trim().max(80).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.attendance === "no" && data.notes.trim().length < 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["notes"],
        message: "Please leave a note explaining why you can't make it.",
      });
    }
  });

export type RsvpPayload = z.infer<typeof rsvpSchema>;

export interface RsvpApiResponse {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
}
