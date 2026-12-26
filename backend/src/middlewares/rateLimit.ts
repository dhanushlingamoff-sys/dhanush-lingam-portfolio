import { rateLimit } from "express-rate-limit";

// Contact form: at most 5 messages per 15 minutes from one IP address.
// Counts are kept in memory, which is fine for a single server (they reset on restart).
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  // Tell the client its limit and when it resets, using the standard RateLimit headers.
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    status: "error",
    message: "Too many messages in a short time. Please try again in a few minutes.",
  },
});