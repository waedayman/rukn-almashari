import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const MAX_FILE = 5 * 1024 * 1024;
const MAX_REQUEST = 6 * 1024 * 1024;
const RECIPIENT = "info@ruknalmashari.sa";

function reply(code: number, error: string) {
  return NextResponse.json({ error }, { status: code, headers: { "Cache-Control": "no-store" } });
}

function text(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return null;
  const result = value.replace(/[\x00-\x1f\x7f]/g, " ").trim();
  return result.length <= max ? result : null;
}

async function withinLimit(request: NextRequest) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const ip = request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!url || !token || !ip) return false;
  const key = "rukn:careers:" + createHash("sha256").update(ip).digest("hex");
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([["INCR", key], ["EXPIRE", key, 3600, "NX"]]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const json: unknown = await res.json();
    if (!Array.isArray(json) || typeof json[0]?.result !== "number" || json[0]?.error || json[1]?.error) return false;
    return json[0].result <= 5;
  } catch {
    return false;
  }
}

function supportedFile(bytes: Uint8Array, filename: string) {
  const lower = filename.toLowerCase();
  const pdf = lower.endsWith(".pdf") && bytes.length >= 5 && String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-";
  const docx = lower.endsWith(".docx") && bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  return pdf ? "application/pdf" : docx ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : null;
}

export async function POST(request: NextRequest) {
  const resendKey = process.env.RESEND_API_KEY;
  const sender = process.env.CAREERS_FROM_EMAIL;
  if (!resendKey || !sender || !process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return reply(503, "service_unavailable");
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return reply(403, "invalid_origin");
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_REQUEST) return reply(413, "request_too_large");
  if (!(await withinLimit(request))) return reply(429, "rate_limited_or_unavailable");

  let form: FormData;
  try { form = await request.formData(); } catch { return reply(400, "invalid_form"); }
  if (form.get("website")) return reply(400, "invalid_form");
  const name = text(form.get("name"), 120);
  const email = text(form.get("email"), 254);
  const phone = text(form.get("phone"), 30);
  const specialty = text(form.get("specialty"), 120);
  const years = text(form.get("years"), 3);
  const position = text(form.get("position"), 120);
  const notes = text(form.get("notes"), 1500);
  const consent = form.get("consent");
  const file = form.get("cv");
  if (!name || !email || !phone || !specialty || years === null || position === null || notes === null || consent !== "yes" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[+\d\s().-]{7,30}$/.test(phone) ||
    !/^\d{1,2}$/.test(years) || Number(years) > 60 || !(file instanceof File) || file.size < 100 || file.size > MAX_FILE) {
    return reply(400, "invalid_fields");
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const mime = supportedFile(bytes, file.name);
  if (!mime) return reply(400, "invalid_cv_file");
  const filename = mime === "application/pdf" ? "applicant-cv.pdf" : "applicant-cv.docx";
  const message = ["New careers application", `Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, `Specialization: ${specialty}`, `Years of experience: ${years}`, `Position: ${position || "Not specified"}`, `Notes: ${notes || "None"}`, "Consent: Given"].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: sender,
        to: [RECIPIENT],
        subject: "New Careers Application — Rukn Almashari Almutanawwia Company",
        text: message,
        attachments: [{ filename, content: Buffer.from(bytes).toString("base64"), content_type: mime }],
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return reply(502, "email_provider_rejected");
    return NextResponse.json({ accepted: true }, { status: 202, headers: { "Cache-Control": "no-store" } });
  } catch {
    return reply(502, "email_provider_unavailable");
  }
}
