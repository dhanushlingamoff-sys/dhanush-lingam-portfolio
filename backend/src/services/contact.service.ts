import { prisma } from "../lib/prisma.js";
import type { ContactInput } from "../validations/contact.validation.js";

// A message to store: everything from the form except the honeypot field.
export type NewContactMessage = Omit<ContactInput, "website">;

// Saves one message and returns only what the caller needs.
export const saveContactMessage = (data: NewContactMessage) =>
  prisma.contactMessage.create({
    data,
    select: { id: true, createdAt: true },
  });

// Records that the notification email went out.
export const markContactEmailed = (id: string) =>
  prisma.contactMessage.update({
    where: { id },
    data: { emailedAt: new Date() },
    select: { id: true },
  });