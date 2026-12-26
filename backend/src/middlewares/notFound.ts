import type { RequestHandler } from "express";

// Any route we don't define: answer in JSON instead of Express's default HTML page.
export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: "Not found" });
};