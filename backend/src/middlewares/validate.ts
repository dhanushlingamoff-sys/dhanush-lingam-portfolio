import type { RequestHandler } from "express";
import { z } from "zod";

// Checks req.body against a schema. On failure: 400 { errors: { field: message } }.
// On success: replaces req.body with the cleaned data (trimmed, defaults filled, unknown fields removed).
export const validate =
  (schema: z.ZodType): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const fieldErrors: Record<string, string[] | undefined> = z.flattenError(result.error).fieldErrors;
      const errors = Object.fromEntries(
        Object.entries(fieldErrors).map(([field, messages]) => [field, messages?.[0] ?? "Invalid value."]),
      );

      // No field errors means the body itself was wrong (missing, or not a JSON object).
      if (Object.keys(errors).length === 0) {
        res.status(400).json({ error: "Invalid request body" });
        return;
      }

      res.status(400).json({ errors });
      return;
    }

    req.body = result.data;
    next();
  };