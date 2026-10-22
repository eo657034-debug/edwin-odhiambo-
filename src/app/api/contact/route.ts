import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/portfolio";

export const runtime = "nodejs";

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function isContactPayload(value: unknown): value is ContactPayload {
  if (typeof value !== "object" || value === null) return false;

  const fields = value as Record<string, unknown>;
  return (
    typeof fields.name === "string" &&
    fields.name.trim().length > 0 &&
    fields.name.length <= 100 &&
    typeof fields.email === "string" &&
    fields.email.length <= 254 &&
    EMAIL_PATTERN.test(fields.email.trim()) &&
    typeof fields.subject === "string" &&
    fields.subject.trim().length > 0 &&
    fields.subject.length <= 150 &&
    typeof fields.message === "string" &&
    fields.message.trim().length > 0 &&
    fields.message.length <= 5000 &&
    (fields.website === undefined || (typeof fields.website === "string" && fields.website.length <= 500))
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ error: "Please submit the contact form as JSON." }, { status: 415 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid message." }, { status: 400 });
  }

  if (!isContactPayload(body)) {
    return NextResponse.json(
      { error: "Please check your details and keep your message under 5,000 characters." },
      { status: 400 },
    );
  }

  if (body.website?.trim()) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form is unavailable: RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "The contact form is temporarily unavailable. Please email me directly." },
      { status: 503 },
    );
  }

  const { name, email, subject, message } = body;
  const resend = new Resend(apiKey);
  try {
    const result = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL || siteConfig.email,
      replyTo: email.trim(),
      subject: `Portfolio enquiry: ${subject.trim()}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#20231f">
          <h2>New portfolio enquiry</h2>
          <p><strong>From:</strong> ${escapeHtml(name.trim())}</p>
          <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject.trim())}</p>
          <hr style="border:0;border-top:1px solid #ddd;margin:24px 0" />
          <p style="white-space:pre-wrap">${escapeHtml(message.trim())}</p>
        </div>
      `,
    });

    if (result.error) {
      console.error("Contact email could not be sent:", result.error);
      return NextResponse.json(
        { error: "Your message couldn’t be delivered just now. Please try again or email me directly." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Contact email request failed:", error);
    return NextResponse.json(
      { error: "Your message couldn’t be delivered just now. Please try again or email me directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
