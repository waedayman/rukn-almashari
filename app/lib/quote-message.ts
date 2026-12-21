import {
  contactDetails,
  labels,
  serviceNames,
  type Locale,
  type ServiceSlug,
} from "./site-data";

export type QuoteRequestDetails = {
  fullName: string;
  company?: string;
  phone: string;
  email: string;
  service: ServiceSlug;
  location: string;
  requirements: string;
  preferredContact: string;
};

export function createQuoteWhatsAppHref(
  lang: Locale,
  details: QuoteRequestDetails,
) {
  const copy = labels[lang];
  const lines = [
    copy.quoteTitle,
    `${copy.quoteFullName}: ${details.fullName}`,
    `${copy.quoteCompany}: ${details.company || "—"}`,
    `${copy.quotePhone}: ${details.phone}`,
    `${copy.quoteEmail}: ${details.email}`,
    `${copy.quoteService}: ${serviceNames[lang][details.service]}`,
    `${copy.quoteLocation}: ${details.location}`,
    `${copy.quoteRequirements}: ${details.requirements}`,
    `${copy.quotePreferredContact}: ${details.preferredContact}`,
  ];
  const url = new URL(contactDetails.whatsappHref);
  url.searchParams.set("text", lines.join("\n"));
  return url.toString();
}
