import assert from "node:assert/strict";
import test from "node:test";
import { createQuoteWhatsAppHref } from "../app/lib/quote-message";

test("builds an English WhatsApp quote message with the selected service and contact preference", () => {
  const url = new URL(
    createQuoteWhatsAppHref("en", {
      fullName: "A. Customer",
      company: "Example Co.",
      phone: "+966 50 000 0000",
      email: "customer@example.com",
      service: "maintenance-renovation",
      location: "Riyadh",
      requirements: "Pool renovation",
      preferredContact: "Phone call",
    }),
  );

  assert.equal(url.origin + url.pathname, "https://wa.me/966502600068");
  assert.match(url.searchParams.get("text") ?? "", /Request a quote/);
  assert.match(url.searchParams.get("text") ?? "", /Maintenance & renovation/);
  assert.match(url.searchParams.get("text") ?? "", /Phone call/);
  assert.match(url.searchParams.get("text") ?? "", /Pool renovation/);
});

test("localizes Arabic quote details and includes optional fields when provided", () => {
  const url = new URL(
    createQuoteWhatsAppHref("ar", {
      fullName: "عميل",
      phone: "+966 50 000 0000",
      email: "customer@example.com",
      service: "equipment-spare-parts",
      location: "الرياض",
      requirements: "قطع غيار",
      preferredContact: "واتساب",
    }),
  );
  const message = url.searchParams.get("text") ?? "";

  assert.match(message, /طلب عرض سعر/);
  assert.match(message, /المعدات والإكسسوارات وقطع الغيار/);
  assert.match(message, /البريد الإلكتروني: customer@example\.com/);
});
