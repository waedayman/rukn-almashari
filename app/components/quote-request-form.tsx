"use client";

import { useState, type FormEvent, type InvalidEvent } from "react";
import {
  labels,
  serviceNames,
  serviceSlugs,
  type Locale,
  type ServiceSlug,
} from "@/app/lib/site-data";
import { createQuoteWhatsAppHref } from "@/app/lib/quote-message";

function isServiceSlug(value: FormDataEntryValue | null): value is ServiceSlug {
  return typeof value === "string" && serviceSlugs.some((slug) => slug === value);
}

export function QuoteRequestForm({ lang }: { lang: Locale }) {
  const copy = labels[lang];
  const [message, setMessage] = useState("");

  function handleInvalid(
    event: InvalidEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget;
    if (field.validity.valueMissing) {
      field.setCustomValidity(
        lang === "ar" ? "هذا الحقل مطلوب." : "This field is required.",
      );
    } else if (
      field.validity.typeMismatch &&
      field instanceof HTMLInputElement &&
      field.type === "email"
    ) {
      field.setCustomValidity(copy.quoteInvalidEmail);
    }
  }

  function clearCustomValidation(
    event: FormEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    event.currentTarget.setCustomValidity("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const selectedService = formData.get("service");
    if (!isServiceSlug(selectedService)) {
      setMessage(copy.quoteInvalidService);
      return;
    }

    setMessage(copy.quoteSendNotice);
    window.location.assign(
      createQuoteWhatsAppHref(lang, {
        fullName: String(formData.get("fullName") ?? ""),
        company: String(formData.get("company") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        service: selectedService,
        location: String(formData.get("location") ?? ""),
        requirements: String(formData.get("requirements") ?? ""),
        preferredContact: String(formData.get("preferredContact") ?? ""),
      }),
    );
  }

  return (
    <div className="quote-request-grid">
      <div className="quote-request-intro">
        <p className="eyebrow">{copy.quoteEyebrow}</p>
        <h2>{copy.quoteTitle}</h2>
        <p>{copy.quoteIntro}</p>
        <p className="quote-privacy">{copy.quotePrivacy}</p>
        <p className="quote-attachment-note">{copy.quoteUnavailableAttachment}</p>
      </div>
      <form
        className="quote-form"
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
        onSubmit={handleSubmit}
      >
        <p className="quote-required-note">* {copy.required}</p>
        <div className="quote-form-grid">
          <label>
            <span>{copy.quoteFullName} <span aria-hidden="true">*</span></span>
            <input
              name="fullName"
              autoComplete="name"
              maxLength={200}
              required
              onInvalid={handleInvalid}
              onInput={clearCustomValidation}
            />
          </label>
          <label>
            <span>{copy.quoteCompany}</span>
            <input name="company" autoComplete="organization" maxLength={200} />
          </label>
          <label>
            <span>{copy.quotePhone} <span aria-hidden="true">*</span></span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              required
              onInvalid={handleInvalid}
              onInput={clearCustomValidation}
            />
          </label>
          <label>
            <span>{copy.quoteEmail} <span aria-hidden="true">*</span></span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              onInvalid={handleInvalid}
              onInput={clearCustomValidation}
            />
          </label>
          <label>
            <span>{copy.quoteService} <span aria-hidden="true">*</span></span>
            <select
              name="service"
              defaultValue=""
              required
              onInvalid={handleInvalid}
              onInput={clearCustomValidation}
            >
              <option value="" disabled>
                {copy.quoteService}
              </option>
              {serviceSlugs.map((slug) => (
                <option value={slug} key={slug}>
                  {serviceNames[lang][slug]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{copy.quoteLocation} <span aria-hidden="true">*</span></span>
            <input
              name="location"
              autoComplete="address-level2"
              maxLength={200}
              required
              onInvalid={handleInvalid}
              onInput={clearCustomValidation}
            />
          </label>
          <label>
            <span>{copy.quotePreferredContact}</span>
            <select name="preferredContact" defaultValue={copy.quoteContactOptions[0]}>
              {copy.quoteContactOptions.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="quote-requirements">
            <span>{copy.quoteRequirements} <span aria-hidden="true">*</span></span>
            <textarea
              name="requirements"
              rows={5}
              maxLength={1500}
              placeholder={copy.quotePlaceholder}
              required
              onInvalid={handleInvalid}
              onInput={clearCustomValidation}
            />
          </label>
        </div>
        <div className="quote-form-submit">
          <button className="button button-dark" type="submit">
            {copy.quoteSubmit}
            <span aria-hidden="true">↗</span>
          </button>
          <p aria-live="polite">{message || copy.quoteSendNotice}</p>
        </div>
      </form>
    </div>
  );
}
