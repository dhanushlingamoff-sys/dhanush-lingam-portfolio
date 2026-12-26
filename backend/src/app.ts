import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { apiRouter } from "./routes/index.js";

export const app = express();

// Behind the host's proxy, read the visitor's real IP (needed for rate limiting).
app.set("trust proxy", env.TRUST_PROXY);

// Security headers (and hides the "X-Powered-By: Express" header).
app.use(helmet());

// Only my own site may call the API from a browser.
app.use(
  cors({
    origin: env.corsOrigins,
    methods: ["POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);

// Read JSON bodies, with a size limit so nobody can send huge payloads.
app.use(express.json({ limit: "20kb" }));

// Health check: lets us (and the hosting platform) confirm the API is up.
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/v1", apiRouter);

// These two must come last: unknown routes, then errors.
app.use(notFound);
app.use(errorHandler);