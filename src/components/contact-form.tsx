"use client";

import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      subject: String(fields.get("subject") ?? "").trim(),
      message: String(fields.get("message") ?? "").trim(),
      website: String(fields.get("website") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const responseType = response.headers.get("content-type") ?? "";
      if (!responseType.toLowerCase().includes("application/json")) {
        setStatus("error");
        setMessage("The server returned an unexpected response. Please email me directly.");
        return;
      }

      const result: unknown = await response.json();
      const errorMessage =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : undefined;

      if (!response.ok) {
        setStatus("error");
        setMessage(errorMessage ?? "Your message couldn’t be sent. Please try again.");
        return;
      }

      if (
        typeof result !== "object" ||
        result === null ||
        !("success" in result) ||
        result.success !== true
      ) {
        setStatus("error");
        setMessage("The server couldn’t confirm delivery. Please email me directly.");
        return;
      }

      form.reset();
      setStatus("success");
      setMessage("Thanks for reaching out. I’ll be in touch soon.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof SyntaxError
          ? "The server returned an unexpected response. Please email me directly."
          : "Couldn’t reach the server. Please try again or email me directly.",
      );
    }
  }

  return (
    <form className="contact-form-wrap" onSubmit={handleSubmit}>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" placeholder="Jane Mwangi" maxLength={100} required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" placeholder="jane@example.com" maxLength={254} required />
        </label>
      </div>
      <label>
        What&apos;s this about?
        <input name="subject" type="text" placeholder="A new project, an idea, a question…" maxLength={150} required />
      </label>
      <label>
        A little more detail
        <textarea name="message" rows={5} placeholder="Tell me what you’re thinking…" maxLength={5000} required />
      </label>
      <button className="button button-dark" type="submit" disabled={status === "sending"}>
        {status === "sending" ? (
          <>Sending <LoaderCircle className="spin-icon" size={17} /></>
        ) : (
          <>Send your message <ArrowUpRight size={17} /></>
        )}
      </button>
      <p className={`form-message${status === "success" ? " form-success" : ""}`} aria-live="polite" role="status">
        {message}
      </p>
    </form>
  );
}
