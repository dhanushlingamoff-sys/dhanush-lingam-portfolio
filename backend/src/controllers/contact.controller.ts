import type { Request, Response } from "express";
import { markContactEmailed, saveContactMessage } from "../services/contact.service.js";
import { sendContactNotification } from "../services/email.service.js";
import type { ContactInput } from "../validations/contact.validation.js";

export const createContact = async (req: Request, res: Response) => {
  // Already validated and cleaned by the validate middleware.
  const { website, ...message } = req.body as ContactInput;

  // Honeypot filled in: it's a bot. Answer as if it worked, so it learns nothing, but do nothing.
  if (website) {
    res.status(201).json({ status: "received" });
    return;
  }

  const saved = await saveContactMessage(message);
  console.log("Contact message saved:", saved.id);

  // The message is safe in the database now, so a failed email must not fail the request.
  // emailed_at stays empty, which shows which messages still need a look.
  try {
    await sendContactNotification(message);
    await markContactEmailed(saved.id);
  } catch (error) {
    console.error("Contact email failed for", saved.id, error);
  }

  res.status(201).json({ status: "received" });
};