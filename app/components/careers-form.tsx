"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/app/lib/site-data";

export function CareersForm({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<"idle" | "success" | "error" | "unavailable">("idle");

  const fields = ar
    ? { name: "الاسم الكامل", email: "البريد الإلكتروني", phone: "رقم الجوال", specialty: "التخصص", years: "سنوات الخبرة", position: "الوظيفة المطلوبة (اختياري)", notes: "معلومات إضافية (اختياري)", cv: "السيرة الذاتية (PDF أو DOCX، حتى 5 ميغابايت)", consent: "أوافق على إرسال بياناتي وسيرتي الذاتية إلى فريق التوظيف لغرض النظر في الطلب.", send: "إرسال طلب التوظيف" }
    : { name: "Full name", email: "Email address", phone: "Mobile number", specialty: "Specialization", years: "Years of experience", position: "Position of interest (optional)", notes: "Additional information (optional)", cv: "CV (PDF or DOCX, up to 5 MB)", consent: "I agree to share my details and CV with the recruitment team for application review.", send: "Submit application" };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("cv");
    if (!(file instanceof File) || file.size === 0 || file.size > 5 * 1024 * 1024 || !/\.(pdf|docx)$/i.test(file.name)) {
      setResult("error");
      return;
    }
    data.set("lang", lang);
    setBusy(true);
    setResult("idle");
    try {
      const response = await fetch("/api/careers", { method: "POST", body: data });
      if (response.ok) {
        setResult("success");
        form.reset();
      } else {
        setResult(response.status === 503 ? "unavailable" : "error");
      }
    } catch {
      setResult("error");
    } finally {
      setBusy(false);
    }
  }

  const inputStyle = { width: "100%", minHeight: 48, padding: "12px 14px", border: "1px solid var(--desert-sand)", background: "var(--limestone)", color: "var(--deep-brown)", borderRadius: 4, font: "inherit" };
  const labelStyle = { display: "grid", gap: 8, fontWeight: 600 } as const;

  return (
    <form className="desert-careers-form" onSubmit={submit} encType="multipart/form-data" style={{ display: "grid", gap: 22, padding: "clamp(20px, 5vw, 44px)", background: "var(--limestone)", border: "1px solid var(--desert-sand)", color: "var(--deep-brown)" }}>
      <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", margin: 0 }}>{ar ? "طلب توظيف" : "Job application"}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 18 }}>
        <label style={labelStyle}>{fields.name}<input style={inputStyle} name="name" maxLength={120} required autoComplete="name" /></label>
        <label style={labelStyle}>{fields.email}<input style={inputStyle} name="email" type="email" maxLength={254} required autoComplete="email" /></label>
        <label style={labelStyle}>{fields.phone}<input style={inputStyle} name="phone" type="tel" maxLength={30} required autoComplete="tel" /></label>
        <label style={labelStyle}>{fields.specialty}<input style={inputStyle} name="specialty" maxLength={120} required /></label>
        <label style={labelStyle}>{fields.years}<input style={inputStyle} name="years" type="number" min={0} max={60} required /></label>
        <label style={labelStyle}>{fields.position}<input style={inputStyle} name="position" maxLength={120} /></label>
      </div>
      <label style={labelStyle}>{fields.notes}<textarea style={{ ...inputStyle, minHeight: 110, resize: "vertical" }} name="notes" maxLength={1500} /></label>
      <label style={labelStyle}>{fields.cv}<input style={{ ...inputStyle, padding: 12 }} type="file" name="cv" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required /></label>
      <label style={{ display: "flex", alignItems: "flex-start", gap: 12, lineHeight: 1.6 }}><input type="checkbox" name="consent" value="yes" required style={{ marginTop: 6 }} />{fields.consent}</label>
      <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--deep-brown)", margin: 0 }}>
        {ar ? "تُرسل البيانات إلى info@ruknalmashari.sa للمراجعة. لا تُرفع الملفات إلى مجلد عام. للاستفسار عن الاحتفاظ بالبيانات أو حذفها، تواصل معنا عبر البريد." : "Your application is sent to info@ruknalmashari.sa for review. Files are not placed in a public folder. For questions about retention or deletion, contact the company by email."}
      </p>
      <button type="submit" className="button button-dark" disabled={busy} style={{ justifyContent: "center", cursor: busy ? "wait" : "pointer" }}>
        {busy ? (ar ? "جارٍ الإرسال..." : "Sending...") : fields.send}
      </button>
      {result === "success" && <p role="status" style={{ color: "var(--deep-brown)" }}>{ar ? "قبل مزود البريد طلب الإرسال. لا يُعد ذلك ضماناً لوصول الرسالة إلى صندوق الوارد." : "The email provider accepted your application. This does not guarantee inbox delivery."}</p>}
      {result === "unavailable" && <p role="alert" style={{ color: "var(--deep-brown)" }}>{ar ? "خدمة التقديم الإلكتروني غير مفعلة حالياً. يرجى إرسال طلبك مباشرة إلى info@ruknalmashari.sa." : "Online applications are not configured yet. Please contact info@ruknalmashari.sa directly."}</p>}
      {result === "error" && <p role="alert" style={{ color: "var(--deep-brown)" }}>{ar ? "لم يتم إرسال الطلب. تأكد من البيانات والملف ثم حاول مرة أخرى." : "Application was not submitted. Check the details and file, then try again."}</p>}
      <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
    </form>
  );
}
