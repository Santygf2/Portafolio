import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { contactRequestSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

/**
 * Gmail SMTP transport. `SMTP_PASSWORD` is an app password: Google shows it
 * with spaces, but the SMTP server expects the 16 characters without them.
 * Timeouts keep a slow connection from hanging the serverless function.
 */
function getTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD?.replace(/\s+/g, "");

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT ?? 465);

  return nodemailer.createTransport({
    host,
    port,
    secure:
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

/**
 * POST /api/contact
 * Validates, checks the honeypot and a per-IP limit, then sends over SMTP.
 * User input is escaped before it touches the email HTML.
 */
export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_json" },
      { status: 400 },
    );
  }

  // Honeypot: return success so bots do not learn they were detected.
  if (typeof payload === "object" && payload !== null && "website" in payload) {
    const website = (payload as { website?: unknown }).website;

    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }
  }

  const parsed = contactRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "invalid" },
      { status: 400 },
    );
  }

  const rateLimit = checkRateLimit(getClientIp(request));

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, code: "rate_limited" },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  const transport = getTransport();
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!transport || !to || !from) {
    console.error(
      "Contact form: missing SMTP_HOST, SMTP_USER, SMTP_PASSWORD, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL.",
    );

    return NextResponse.json(
      { ok: false, code: "not_configured" },
      { status: 503 },
    );
  }

  const { name, email, message, locale } = parsed.data;
  const isEnglish = locale === "en";
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const subject = isEnglish
    ? `New message from ${name.replace(/[\r\n]+/g, " ")} — Portfolio`
    : `Nuevo mensaje de ${name.replace(/[\r\n]+/g, " ")} — Portafolio`;
  const copy = isEnglish
    ? { heading: "New message", name: "Name", email: "Email", message: "Message" }
    : { heading: "Nuevo mensaje", name: "Nombre", email: "Correo", message: "Mensaje" };

  const text = [
    `${copy.name}: ${name}`,
    `${copy.email}: ${email}`,
    "",
    message,
  ].join("\n");

  const html = `
    <div style="margin:0;padding:24px;background:#0f1218;color:#e7e9ee;font-family:Inter,Arial,sans-serif">
      <div style="max-width:560px;margin:0 auto;padding:24px;border:1px solid #262c38;border-radius:16px;background:#161a22">
        <p style="margin:0 0 8px;color:#98a1b2;font-size:11px;letter-spacing:.14em;text-transform:uppercase">Portafolio</p>
        <h1 style="margin:0 0 20px;color:#e7e9ee;font-size:20px">${copy.heading}</h1>
        <p style="margin:0 0 4px;color:#98a1b2;font-size:12px">${copy.name}</p>
        <p style="margin:0 0 16px;color:#e7e9ee;font-size:14px">${safeName}</p>
        <p style="margin:0 0 4px;color:#98a1b2;font-size:12px">${copy.email}</p>
        <p style="margin:0 0 20px;color:#e7e9ee;font-size:14px">
          <a href="mailto:${safeEmail}" style="color:#7c9cff;text-decoration:none">${safeEmail}</a>
        </p>
        <p style="margin:0 0 6px;color:#98a1b2;font-size:12px">${copy.message}</p>
        <div style="color:#e7e9ee;font-size:14px;line-height:1.65">${safeMessage}</div>
      </div>
    </div>
  `;

  try {
    await transport.sendMail({
      from,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error("Contact form: SMTP send failed.", error);

    return NextResponse.json(
      { ok: false, code: "send_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
