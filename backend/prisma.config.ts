import { defineConfig, env } from "prisma/config";

// Settings for the Prisma CLI (migrate, generate, studio).
// Prisma 7 doesn't read .env by itself, so load it with Node's built-in loader.
// On the hosting platform there's no .env file (settings come from its dashboard), hence the try.
try {
  process.loadEnvFile();
} catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});