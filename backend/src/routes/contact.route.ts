import { contactLimiter } from "../middlewares/rateLimit.js";
import { Router } from "express";
import { createContact } from "../controllers/contact.controller.js";
import { validate } from "../middlewares/validate.js";
import { contactSchema } from "../validations/contact.validation.js";

export const contactRouter = Router();

// POST /api/v1/contact → rate limit → validate the body → controller
contactRouter.post("/", contactLimiter, validate(contactSchema), createContact);