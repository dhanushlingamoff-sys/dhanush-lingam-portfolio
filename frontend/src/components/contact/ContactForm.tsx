"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Magnetic } from "@/components/ui/Magnetic";

/**
 * Numbered contact form. Sends JSON to the Express API described in
 * docs/API_CONTRACT.md:  POST {NEXT_PUBLIC_API_URL}/api/v1/contact
 */

type Field = "name" | "email" | "company" | "subject" | "message";
type Status = "idle" | "sending" | "success" | "error";

const fields: { name: Field; label: string; placeholder: string; type?: string; required?: boolean; multiline?: boolean }[] = [
  { name: "name", label: "What's your name?", placeholder: "Your name *", required: true },
  { name: "email", label: "What's your email?", placeholder: "you@company.com *", type: "email", required: true },
  { name: "company", label: "What's the name of your organisation?", placeholder: "Company or organisation" },
  { name: "subject", label: "What are you reaching out about?", placeholder: "Job opportunity, freelance project, just saying hi…" },
  { name: "message", label: "Your message", placeholder: "Hello Dhanush, … *", required: true, multiline: true },
];

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function ContactForm() {
  const baseId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [message, setMessage] = useState("");

  function validate(data: Record<Field, string>) {
    const next: Partial<Record<Field, string>> = {};
    if (data.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) next.email = "Please enter a valid email address.";
    if (data.message.trim().length < 10) next.message = "Please write a message of at least 10 characters.";
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const data = {
      name: raw.name ?? "",
      email: raw.email ?? "",
      company: raw.company ?? "",
      subject: raw.subject ?? "",
      message: raw.message ?? "",
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[aria-invalid="true"]`)?.focus();
      return;
    }

    if (!API_URL) {
      setStatus("error");
      setMessage(`The contact form isn't connected yet. Please email me at ${site.email}.`);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/api/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: raw.website ?? "" }),
      });

      if (res.status === 201) {
        form.reset();
        setStatus("success");
        setMessage("Thanks — your message is on its way. I'll get back to you soon.");
        return;
      }

      const body = await res.json().catch(() => null);
      if (res.status === 400 && body?.errors) {
        setErrors(body.errors);
        setStatus("idle");
        return;
      }
      setStatus("error");
      setMessage(
        res.status === 429
          ? "Too many messages in a short time. Please try again in a few minutes."
          : `Something went wrong. Please try again, or email me at ${site.email}.`,
      );
    } catch {
      setStatus("error");
      setMessage(`Couldn't reach the server. Please try again, or email me at ${site.email}.`);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative">
      {/* Honeypot: real visitors never see or fill this. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((f, i) => {
        const id = `${baseId}-${f.name}`;
        const errorId = `${id}-error`;
        const error = errors[f.name];
        const common = {
          id,
          name: f.name,
          placeholder: f.placeholder,
          required: f.required,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className:
            "-mt-[0.33em] block w-full resize-none bg-transparent pb-[2em] pt-[1em] text-white placeholder:text-white/35 focus:outline-none",
        } as const;

        return (
          <div
            key={f.name}
            data-reveal="item"
            className={cn(
              "relative border-b border-white/20 px-[2.75em] text-[1.33em] max-[720px]:pl-[1.5em] max-[720px]:pr-0 max-[720px]:text-[1.15em]",
              i === 0 && "border-t",
            )}
          >
            <span aria-hidden="true" className="absolute left-0 top-[3.4em] text-[0.6em] uppercase tracking-[0.05em] text-muted-dark">
              {String(i + 1).padStart(2, "0")}
            </span>
            <label htmlFor={id} className="block pt-[1.66em]">
              {f.label}
            </label>
            {f.multiline ? (
              <textarea rows={8} {...common} />
            ) : (
              <input
                type={f.type ?? "text"}
                autoComplete={f.name === "email" ? "email" : f.name === "name" ? "name" : f.name === "company" ? "organization" : "off"}
                {...common}
              />
            )}
            {error ? (
              <p id={errorId} className="-mt-[1.25em] pb-[1.25em] text-[0.75em] text-[#ff8a8a]">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      {/* Round send button hanging off the last line, like the reference */}
      <div data-reveal="item" data-reveal-delay="0.2" className="relative z-[5] float-right -translate-x-[20%] -translate-y-[60%]">
        <Magnetic>
          <button
            type="submit"
            disabled={status === "sending"}
            className="relative isolate flex size-[clamp(9rem,12vw,11rem)] items-center justify-center overflow-hidden rounded-full bg-accent text-base text-white before:absolute before:inset-x-[-10%] before:top-full before:-z-10 before:aspect-square before:rounded-full before:bg-accent-hover before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:-translate-y-full disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send it!"}
          </button>
        </Magnetic>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn("clear-both min-h-6 text-lg", status === "success" ? "text-white" : "text-[#ff8a8a]")}
      >
        {status === "success" || status === "error" ? message : ""}
      </p>
    </form>
  );
}
