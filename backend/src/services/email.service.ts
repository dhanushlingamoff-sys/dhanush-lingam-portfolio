import { Resend } from "resend";
import { env } from "../config/env.js";
import type { NewContactMessage } from "./contact.service.js";

// One shared Resend client, like the Prisma one.
const resend = new Resend(env.RESEND_API_KEY);

// Turns line breaks and runs of spaces into one space, so a subject can't span lines.
const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

// Emails me a new contact message. Throws if Resend refuses it.
export const sendContactNotification = async (msg: NewContactMessage) => {
  const { error } = await resend.emails.send({
    from: env.CONTACT_FROM_EMAIL,
    to: env.CONTACT_TO_EMAIL,
    // Pressing "Reply" in my inbox answers the visitor directly.
    replyTo: msg.email,
    subject: oneLine(`Portfolio: ${msg.subject || `message from ${msg.name}`}`),
    text: [
      `Name: ${msg.name}`,
      `Email: ${msg.email}`,
      `Company: ${msg.company || "-"}`,
      `Subject: ${msg.subject || "-"}`,
      "",
      msg.message,
    ].join("\n"),
  });

  if (error) throw new Error(`Resend: ${error.message}`);
};