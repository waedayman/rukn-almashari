import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChatOpenButton } from "@/app/components/chat-open-button";
import { HeroMedia } from "@/app/components/hero-media";
import { ScrollRevealObserver } from "@/app/components/scroll-reveal-observer";
import { SiteFrame } from "@/app/components/site";
import {
  contactDetails,
  homeContent,
  labels,
  managerNames,
  serviceContent,
  serviceImages,
  serviceNames,
  serviceSlugs,
  type Locale,
  type ServiceSlug,
} from "@/app/lib/site-data";

const locales: Locale[] = ["ar", "en"];
const baseTitle = {
  ar: "شركة ركن المشاريع المتنوعة",
  en: "Rukn Al Mashari Al Motanawweiah Company",
} satisfies Record<Locale, string>;

function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

function isServiceSlug(value: string): value is ServiceSlug {
  return serviceSlugs.some((slug) => slug === value);
}

function routeFor(lang: Locale, slug?: ServiceSlug) {
  return `/${lang}${slug ? `/${slug}` : ""}`;
}

const relatedServiceSlugs: Record<ServiceSlug, ServiceSlug[]> = {
  "swimming-pools": ["jacuzzi-spa", "sauna", "maintenance-renovation"],
  sauna: ["jacuzzi-spa", "swimming-pools", "equipment-spare-parts"],
  "jacuzzi-spa": ["swimming-pools", "sauna", "equipment-spare-parts"],
  "water-fountains": ["landscaping", "swimming-pools", "maintenance-renovation"],
  landscaping: ["water-fountains", "maintenance-renovation", "swimming-pools"],
  "maintenance-renovation": ["swimming-pools", "water-fountains", "equipment-spare-parts"],
  "equipment-spare-parts": ["swimming-pools", "jacuzzi-spa", "maintenance-renovation"],
};

export function generateStaticParams(): Array<{ lang: Locale; slug: string[] }> {
  return locales.flatMap((lang) => [
    { lang, slug: [] },
    ...serviceSlugs.map((slug) => ({ lang, slug: [slug] })),
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang = rawLang;
  let currentSlug: ServiceSlug | undefined = undefined;
  if (slug) {
    if (slug.length !== 1 || !isServiceSlug(slug[0])) notFound();
    currentSlug = slug[0];
  }

  const service = currentSlug ? serviceContent[lang][currentSlug] : undefined;
  const title = service ? `${service.title} | ${baseTitle[lang]}` : baseTitle[lang];
  const description = service
    ? service.description
    : lang === "ar"
      ? "حلول متكاملة للمسابح والساونا وغرف البخار والجاكوزي والنوافير والحدائق والصيانة والتجديد والمعدات وقطع الغيار في الرياض."
      : "Integrated services for pools, sauna and steam rooms, jacuzzis, fountains, landscaping, maintenance, renovation, equipment and spare parts in Riyadh.";
  const path = routeFor(lang, currentSlug);
  const alternatePath = routeFor(lang === "ar" ? "en" : "ar", currentSlug);
  const image = currentSlug
    ? serviceImages[currentSlug]
    : "/images/hero/villa-pool-poster.webp";
  const siteUrl = process.env.SITE_URL;

  return {
    title,
    description,
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    alternates: {
      languages: {
        ar: lang === "ar" ? path : alternatePath,
        en: lang === "en" ? path : alternatePath,
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      siteName: baseTitle[lang],
      locale: lang === "ar" ? "ar_SA" : "en_SA",
      images: siteUrl
        ? [
            {
              url: image,
              alt:
                service?.alt ??
                (lang === "ar"
                  ? "لقطة توضيحية لفيلا معاصرة ومسبح خارجي"
                  : "Illustrative footage of a contemporary villa and outdoor pool"),
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: siteUrl ? [image] : undefined,
    },
  };
}

function ReferenceImage({
  src,
  alt,
  lang,
  priority = false,
  sizes = "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 45vw",
}: {
  src: string;
  alt: string;
  lang: Locale;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="cover-image"
      />
      <span className="reference-tag">{labels[lang].reference}</span>
    </>
  );
}

function HomePage({ lang }: { lang: Locale }) {
  const copy = labels[lang];
  const content = homeContent[lang];
  const isArabic = lang === "ar";

  return (
    <main id="main">
      <ScrollRevealObserver />
      <section className="hero">
        <div className="hero-image">
          <HeroMedia lang={lang} />
        </div>
        <div className="hero-shade" />
        <div className="hero-content page-width">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" />
            {content.eyebrow}
          </p>
          <h1>{content.headline}</h1>
          <p className="hero-intro">{content.intro}</p>
          <div className="hero-actions">
            <Link className="button button-light" href="#contact">
              {copy.contact}
              <span aria-hidden="true">↗</span>
            </Link>
            <ChatOpenButton
              className="text-link text-link-light"
              label={copy.chatAssistant}
            />
            <Link className="text-link text-link-light" href="#services">
              {copy.services}
              <span aria-hidden="true">↓</span>
            </Link>
            <a
              className="text-link text-link-light hero-whatsapp"
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              {copy.whatsapp}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-location" dir="ltr">
          <span className="location-dot" />
          RIYADH, SAUDI ARABIA
        </div>
        <div className="hero-bottom-line page-width">
          <span>01 — 07</span>
          <span>{copy.imageNote}</span>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="page-width about-grid">
          <div className="about-copy" data-reveal="up">
            <p className="eyebrow">{content.aboutEyebrow}</p>
            <h2>{content.aboutTitle}</h2>
            <p className="body-copy">{content.aboutBody}</p>
            <p className="body-copy body-copy-muted">{content.aboutSecond}</p>
            <Link className="text-link text-link-dark" href="#contact">
              {copy.contact}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="experience-card" data-reveal="up">
            <div className="experience-mark" aria-hidden="true">
              <span>30</span>
              <span className="experience-plus">≈</span>
            </div>
            <div className="experience-rule" />
            <p>
              {isArabic
                ? "عاماً من الخبرة المتراكمة في السوق السعودي"
                : "years of accumulated experience in the Saudi market"}
            </p>
            <small>
              {isArabic
                ? "الكيان القانوني الحالي تأسس قبل نحو عامين."
                : "The current legal entity was established around two years ago."}
            </small>
          </div>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{content.servicesEyebrow}</p>
              <h2>{content.servicesTitle}</h2>
            </div>
            <p className="section-intro">{content.servicesIntro}</p>
          </div>
          <div className="service-grid">
            {serviceSlugs.map((slug, index) => {
              const service = serviceContent[lang][slug];
              return (
                <Link
                  className={`service-card service-card-${index + 1}`}
                  href={routeFor(lang, slug)}
                  key={slug}
                  data-reveal="up"
                >
                  <div className="service-card-image">
                    <ReferenceImage
                      src={serviceImages[slug]}
                      alt={service.alt}
                      lang={lang}
                      sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 45vw"
                    />
                    <span className="service-card-shade" aria-hidden="true" />
                    <span className="service-index">0{index + 1}</span>
                    <div className="service-card-content">
                      <h3>{serviceNames[lang][slug]}</h3>
                      <span className="service-card-link">
                        {copy.explore}
                        <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
            <p className="image-disclaimer">{copy.imageNote}</p>
          </div>
        </div>
      </section>

      <section className="capabilities-section section-pad">
        <div className="page-width">
          <div className="capabilities-heading" data-reveal="up">
            <div>
              <p className="eyebrow">{content.capabilitiesEyebrow}</p>
              <h2>{content.capabilitiesTitle}</h2>
            </div>
            <p>{content.capabilitiesIntro}</p>
          </div>
          <ol className="capabilities-flow">
            {content.capabilities.map((step, index) => (
              <li
                className="capability-step"
                key={step}
                data-reveal="up"
              >
                <span>0{index + 1}</span>
                <h3>{step}</h3>
                {index < content.capabilities.length - 1 && (
                  <span className="capability-arrow" aria-hidden="true">↗</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="page-width">
          <div className="section-heading section-heading-light">
            <div>
              <p className="eyebrow eyebrow-light">{content.processEyebrow}</p>
              <h2>{content.processTitle}</h2>
            </div>
            <p className="section-intro">{content.processIntro}</p>
          </div>
          <ol className="process-grid">
            {content.process.map((step, index) => (
              <li className="process-step" key={step.title} data-reveal="up">
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reasons-section section-pad">
        <div className="page-width reasons-grid">
          <div className="reasons-heading" data-reveal="up">
            <p className="eyebrow">{content.differenceEyebrow}</p>
            <h2>{content.differenceTitle}</h2>
          </div>
          <div className="reasons-list">
            {content.reasons.map((reason, index) => (
              <article className="reason-item" key={reason.title} data-reveal="up">
                <span className="reason-number">0{index + 1}</span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-cta-banner">
        <div className="page-width contact-cta-banner-inner">
          <div>
            <p className="eyebrow eyebrow-light">{content.ctaEyebrow}</p>
            <h2>{content.ctaTitle}</h2>
          </div>
          <div className="contact-cta-actions">
            <Link className="button button-light" href="#contact">
              {copy.contact}
              <span aria-hidden="true">↗</span>
            </Link>
            <a
              className="text-link text-link-light"
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              {copy.whatsapp}
              <span aria-hidden="true">↗</span>
            </a>
            <ChatOpenButton
              className="text-link text-link-light"
              label={copy.chatAssistant}
            />
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="page-width contact-grid">
          <div className="contact-details">
            <p className="eyebrow">{content.contactEyebrow}</p>
            <h2>{content.contactTitle}</h2>
            <p className="contact-address">{content.location}</p>
            <p className="postal-code">{content.postalCode}</p>
            <div className="contact-methods">
              <a href={contactDetails.phoneHref} className="contact-method">
                <span>{copy.call}</span>
                <strong dir="ltr">{contactDetails.phone}</strong>
              </a>
              <a href={contactDetails.emailHref} className="contact-method">
                <span>{copy.email}</span>
                <strong>{contactDetails.email}</strong>
              </a>
              <a
                href={contactDetails.whatsappHref}
                className="contact-method"
                target="_blank"
                rel="noreferrer"
              >
                <span>{copy.whatsapp}</span>
                <strong dir="ltr">{contactDetails.phone}</strong>
              </a>
              <div className="contact-method">
                <span>{copy.hours}</span>
                <strong>{copy.allDay}</strong>
              </div>
            </div>
            <div className="manager-line">
              <span>{copy.manager}</span>
              <strong>{managerNames[lang]}</strong>
            </div>
          </div>
          <div className="map-panel">
            <div className="map-heading">
              <div>
                <p className="eyebrow">{copy.locationTitle}</p>
                <p>{content.location}</p>
              </div>
              <a href={contactDetails.mapHref} target="_blank" rel="noreferrer">
                {copy.mapLink}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <iframe
              className="map-frame"
              src={contactDetails.mapEmbed}
              title={copy.locationTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="map-note">
              {isArabic
                ? "عرض خريطة بحثية للعنوان المقدم، دون تحديد دبوس دقيق."
                : "Address-based map search for the supplied location; no exact pin is specified."}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function ServicePage({
  lang,
  slug,
}: {
  lang: Locale;
  slug: ServiceSlug;
}) {
  const copy = labels[lang];
  const service = serviceContent[lang][slug];
  const isArabic = lang === "ar";
  const serviceNumber = String(serviceSlugs.indexOf(slug) + 1).padStart(2, "0");
  const relatedServices = relatedServiceSlugs[slug];

  return (
    <main id="main" className={`service-page service-page-${slug}`}>
      <section className="service-hero">
        <div className="service-hero-image">
          <ReferenceImage
            src={serviceImages[slug]}
            alt={service.alt}
            lang={lang}
            priority
            sizes="100vw"
          />
        </div>
        <div className="service-hero-shade" />
        <div className="page-width service-hero-content">
          <div className="breadcrumbs">
            <Link href={`/${lang}`}>{copy.home}</Link>
            <span aria-hidden="true">/</span>
            <span>{serviceNames[lang][slug]}</span>
          </div>
          <p className="eyebrow eyebrow-light">{service.eyebrow}</p>
          <h1>{service.title}</h1>
          <p>{service.introduction}</p>
          <Link className="button button-light" href={`/${lang}#contact`}>
            {copy.contact}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className="service-hero-number" dir="ltr" aria-hidden="true">
          {serviceNumber} <span>/ 07</span>
        </span>
        <span className="service-hero-disclaimer">{copy.imageNote}</span>
      </section>

      <section className="service-overview section-pad">
        <div className="page-width service-overview-grid">
          <div className="service-overview-title">
            <p className="eyebrow">{copy.services}</p>
            <h2>{service.overviewTitle}</h2>
          </div>
          <div className="service-overview-copy">
            <p className="body-copy">{service.overview}</p>
            <p className="body-copy body-copy-muted">
              {isArabic
                ? "يتم تحديد نطاق كل مشروع ومتطلباته بالتنسيق مع العميل."
                : "Each project’s scope and requirements are discussed with the client."}
            </p>
          </div>
        </div>
      </section>

      <section className="service-scope-section section-pad">
        <div className="page-width service-scope-grid">
          <div className="scope-heading">
            <p className="eyebrow">{service.workTitle}</p>
            <h2>{isArabic ? "من الفكرة إلى العناية المستمرة" : "From first idea to ongoing care"}</h2>
          </div>
          <div className="scope-list">
            {service.work.map((item, index) => (
              <div className="scope-item" key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="equipment-section section-pad">
        <div className="page-width equipment-card">
          <div className="equipment-index" aria-hidden="true" dir="ltr">
            {serviceNumber}
          </div>
          <div className="equipment-copy">
            <p className="eyebrow">{serviceNames[lang][slug]}</p>
            <h2>{service.equipmentTitle}</h2>
            <p className="body-copy">{service.equipment}</p>
            <a
              className="text-link text-link-dark"
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              {copy.whatsapp}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="related-services-section section-pad">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{copy.services}</p>
              <h2>{copy.relatedServices}</h2>
            </div>
          </div>
          <nav className="related-services-list" aria-label={copy.relatedServices}>
            {relatedServices.map((relatedSlug) => (
              <Link href={routeFor(lang, relatedSlug)} key={relatedSlug}>
                <span>{serviceNames[lang][relatedSlug]}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="service-cta">
        <div className="page-width service-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">{copy.contact}</p>
            <h2>
              {isArabic
                ? "هل لديك مشروع في ذهنك؟"
                : "Have a project in mind?"}
            </h2>
          </div>
          <Link className="button button-light" href={`/${lang}#contact`}>
            {copy.contact}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang: rawLang, slug } = await params;
  if (!isLocale(rawLang)) notFound();

  const lang = rawLang;
  let currentSlug: ServiceSlug | undefined = undefined;
  if (slug) {
    if (slug.length !== 1 || !isServiceSlug(slug[0])) notFound();
    currentSlug = slug[0];
  }

  return (
    <SiteFrame lang={lang} currentSlug={currentSlug}>
      {currentSlug ? <ServicePage lang={lang} slug={currentSlug} /> : <HomePage lang={lang} />}
    </SiteFrame>
  );
}
