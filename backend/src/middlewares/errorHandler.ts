import type { ErrorRequestHandler } from "express";

// Last stop for every error. Express knows it's an error handler because it takes 4 arguments.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // Errors from express.json() (broken JSON, body too large) come with a 4xx status: the client's fault.
  const status = typeof err?.status === "number" && err.status >= 400 && err.status < 500 ? err.status : 500;

  if (status === 500) {
    // Full details go to our logs only, never to the client.
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
    return;
  }

  res.status(status).json({ error: "Invalid request" });
};