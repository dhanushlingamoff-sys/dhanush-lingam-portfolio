import { z } from "zod";

// Rules from docs/API_CONTRACT.md. Messages are shown under each field on the contact form.
export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(2, "Your name needs at least 2 characters.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string({ error: "Please enter your email address." })
    .trim()
    .max(254, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  company: z
    .string({ error: "Please enter text." })
    .trim()
    .max(120, "Please keep this under 120 characters.")
    .optional()
    .default(""),
  subject: z
    .string({ error: "Please enter text." })
    .trim()
    .max(120, "Please keep this under 120 characters.")
    .optional()
    .default(""),
  message: z
    .string({ error: "Please write a message." })
    .trim()
    .min(10, "Your message needs at least 10 characters.")
    .max(5000, "Please keep your message under 5000 characters."),
  // Honeypot: hidden on the form, so only bots fill it in.
  website: z.string().optional().default(""),
});

// The TypeScript type of a valid message, taken from the schema (no need to write it twice).
export type ContactInput = z.infer<typeof contactSchema>;