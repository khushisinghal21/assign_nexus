import { z } from "zod";

const urlSchema = z
  .string()
  .url({ message: "Please enter a valid URL (include https://)" })
  .refine(
    (url) => {
      try {
        const parsed = new URL(url);
        return ["http:", "https:"].includes(parsed.protocol);
      } catch {
        return false;
      }
    },
    { message: "URL must use http or https protocol" }
  );

export const analyzeInputSchema = z
  .object({
    description: z
      .string()
      .max(5000, "Description must be under 5000 characters")
      .optional(),
    websiteUrl: z.string().optional(),
    companyName: z
      .string()
      .max(200, "Company name must be under 200 characters")
      .optional(),
    concept: z
      .string()
      .max(5000, "Concept must be under 5000 characters")
      .optional(),
  })
  .superRefine((data, ctx) => {
    const hasInput =
      (data.description && data.description.trim().length >= 10) ||
      (data.concept && data.concept.trim().length >= 10) ||
      (data.companyName && data.companyName.trim().length >= 2) ||
      (data.websiteUrl && data.websiteUrl.trim().length > 0);

    if (!hasInput) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Provide at least one input: product description (10+ chars), concept, company name, or website URL",
        path: ["description"],
      });
    }

    if (data.websiteUrl && data.websiteUrl.trim().length > 0) {
      const result = urlSchema.safeParse(data.websiteUrl.trim());
      if (!result.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: result.error.issues[0]?.message ?? "Invalid URL",
          path: ["websiteUrl"],
        });
      }
    }
  });

export type AnalyzeInput = z.infer<typeof analyzeInputSchema>;

export function sanitizeInput(input: AnalyzeInput): AnalyzeInput {
  const sanitize = (str?: string) =>
    str
      ?.trim()
      .replace(/<[^>]*>/g, "")
      .replace(/[<>"'&]/g, "")
      .slice(0, 5000);

  return {
    description: sanitize(input.description),
    websiteUrl: input.websiteUrl?.trim(),
    companyName: sanitize(input.companyName)?.slice(0, 200),
    concept: sanitize(input.concept),
  };
}
