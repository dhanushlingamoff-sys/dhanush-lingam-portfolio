import { Router } from "express";
import { contactRouter } from "./contact.route.js";

// Every API route lives under /api/v1 (mounted in app.ts).
export const apiRouter = Router();

apiRouter.use("/contact", contactRouter);