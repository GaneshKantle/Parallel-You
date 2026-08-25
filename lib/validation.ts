import { z } from "zod";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^\d{2}:\d{2}$/;

export const birthMomentSchema = z
  .object({
    date: z
      .string()
      .min(1, "A birth date is needed.")
      .regex(DATE_PATTERN, "Enter a full birth date."),
    time: z
      .string()
      .min(1, "An approximate birth time is needed.")
      .regex(TIME_PATTERN, "Enter a birth time."),
    location: z
      .string()
      .trim()
      .min(2, "A city or country is needed.")
      .max(120, "Keep the location a little shorter."),
  })
  .superRefine((value, ctx) => {
    const parsed = new Date(`${value.date}T${value.time}:00`);
    if (Number.isNaN(parsed.getTime())) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: "That date and time could not be read.",
      });
      return;
    }
    if (parsed.getFullYear() < 1900) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: "Please enter a date from 1900 onward.",
      });
    }
    if (parsed.getTime() > Date.now()) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: "A birth moment cannot be in the future.",
      });
    }
  });

export type BirthMomentFields = z.infer<typeof birthMomentSchema>;

export type FieldErrors = Partial<
  Record<keyof BirthMomentFields, string>
>;

export function validateBirthMoment(input: BirthMomentFields): {
  success: true;
  data: BirthMomentFields;
} | {
  success: false;
  errors: FieldErrors;
} {
  const result = birthMomentSchema.safeParse(input);
  if (result.success) {
    return { success: true, data: result.data };
  }
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (key === "date" || key === "time" || key === "location") {
      if (!errors[key]) {
        errors[key] = issue.message;
      }
    }
  }
  return { success: false, errors };
}
