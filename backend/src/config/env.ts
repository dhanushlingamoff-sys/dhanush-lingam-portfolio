import { z } from "zod";

// Every setting the API needs, checked once at startup.
// If something is missing or wrong, the server refuses to start with a clear message.
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  // How many proxies sit in front of the API: 0 locally, usually 1 on the hosting platform.
  TRUST_PROXY: z.coerce.number().int().min(0).default(0),
  // Sites allowed to call the API from a browser, comma-separated.
  CORS_ORIGINS: z.string().default("http://localhost:3000"),

  // Neon connection string. Secret: only ever in .env or the host's dashboard.
  DATABASE_URL: z.url({
    protocol: /^postgres(ql)?$/,
    error: "DATABASE_URL must be a postgres:// or postgresql:// URL",
  }),

    // Resend (step 4): sends me an email for each new contact message.
  RESEND_API_KEY: z.string().startsWith("re_", "RESEND_API_KEY must start with re_"),
  CONTACT_TO_EMAIL: z.email("CONTACT_TO_EMAIL must be an email address"),
  CONTACT_FROM_EMAIL: z.string().min(1, "CONTACT_FROM_EMAIL is required"),

});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:", z.flattenError(parsed.error).fieldErrors);
  process.exit(1);
}

export const env = {
  ...parsed.data,
  corsOrigins: parsed.data.CORS_ORIGINS.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};