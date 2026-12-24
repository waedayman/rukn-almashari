import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChatOpenButton } from "@/app/components/chat-open-button";
import { CareersForm } from "@/app/components/careers-form";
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
  en: "Rukn Almashari Almutanawwia Company",
} satisfies Record<Locale, string>;

function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

function isServiceSlug(value: string): value is ServiceSlug {
  return serviceSlugs.some((slug) => slug === value);
}

function routeFor(lang: Locale, slug?: ServiceSlug | "careers") {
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
    { lang, slug: ["careers"] },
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
  const isCareers = slug?.length === 1 && slug[0] === "careers";
  if (slug && !isCareers) {
    if (slug.length !== 1 || !isServiceSlug(slug[0])) notFound();
    currentSlug = slug[0];
  }

  const service = currentSlug ? serviceContent[lang][currentSlug] : undefined;
  const title = isCareers
    ? `${lang === "ar" ? "الوظائف" : "Careers"} | ${baseTitle[lang]}`
    : service ? `${service.title} | ${baseTitle[lang]}` : baseTitle[lang];
  const description = isCareers
    ? (lang === "ar" ? "تقدم بطلب وظيفة لدى شركة ركن المشاريع المتنوعة في الرياض." : "Apply for career opportunities with Rukn Almashari Almutanawwia Company in Riyadh.")
    : service
    ? service.description
    : lang === "ar"
      ? "حلول متكاملة للمسابح والساونا وغرف البخار والجاكوزي والنوافير والحدائق والصيانة والتجديد والمعدات وقطع الغيار في الرياض."
      : "Integrated services for pools, sauna and steam rooms, jacuzzis, fountains, landscaping, maintenance, renovation, equipment and spare parts in Riyadh.";
  const path = routeFor(lang, isCareers ? "careers" : currentSlug);
  const alternatePath = routeFor(lang === "ar" ? "en" : "ar", isCareers ? "careers" : currentSlug);
  const image = currentSlug
    ? serviceImages[currentSlug]
    : "/images/hero/desert-luxury.webp";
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
      <section className="hero v2-cinematic-hero">
        <div className="hero-image">
          <Image src="/images/hero/desert-luxury.webp" alt="" fill priority sizes="100vw" className="v2-hero-visual" />
        </div>
        <div className="hero-shade" />
        <div className="hero-content page-width">
          <p className="eyebrow eyebrow-light">
            {isArabic ? "المياه · العافية · المساحات الخارجية" : "WATER · WELLNESS · OUTDOOR SPACES"}
          </p>
          <h1 className="cinematic-headline">
            <span>{isArabic ? "مساحات تنبض بالماء" : "Spaces brought to life by water."}</span>{" "}
            <span className="cinematic-headline-gold">{isArabic ? "وتصاميم تدوم." : "Designs that endure."}</span>
          </h1>
          <p className="hero-intro">{isArabic
            ? "حلول متكاملة لتصميم وإنشاء وتجهيز وصيانة المسابح والسبا والحدائق والنوافير."
            : "Complete solutions for the design, construction, equipment and care of pools, spas, gardens and fountains."}</p>
          <div className="hero-actions cinematic-actions">
            <Link className="button button-light cinematic-primary" href="#services">
              {isArabic ? "اكتشف خدماتنا" : "Explore our services"}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button cinematic-outline" href="#contact">{copy.contact}</Link>
            <div className="cinematic-secondary-actions">
              <ChatOpenButton className="text-link text-link-light" label={copy.chatAssistant} />
              <a className="text-link text-link-light hero-whatsapp" href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer">{copy.whatsapp}</a>
            </div>
          </div>
        </div>
        <div className="cinematic-hero-footer">
          <span className="cinematic-hero-note">{copy.imageNote}</span>
          <Link href="#services" className="cinematic-scroll" aria-label={isArabic ? "انتقل إلى الخدمات" : "Scroll to services"}><span aria-hidden="true">↓</span></Link>
          <span className="cinematic-location" dir="ltr">RIYADH · SAUDI ARABIA</span>
        </div>
      </section>

      <div className="v2-editorial-ribbon" aria-label={isArabic ? "مجالات خدماتنا" : "Our disciplines"}>
        <span>{isArabic ? "مسابح معمارية" : "ARCHITECTURAL POOLS"}</span>
        <span aria-hidden="true">✦</span>
        <span>{isArabic ? "عافية وسبا" : "WELLNESS & SPA"}</span>
        <span aria-hidden="true">✦</span>
        <span>{isArabic ? "مناظر طبيعية" : "LANDSCAPE DESIGN"}</span>
        <span aria-hidden="true">✦</span>
        <span>{isArabic ? "أنظمة مائية" : "WATER FEATURES"}</span>
      </div>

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
          <div className="service-grid cinematic-service-gallery">
            {serviceSlugs.map((slug, index) => {
              const service = serviceContent[lang][slug];
              return (
                <Link
                  className={`service-card cinematic-service-entry service-card-${index + 1}`}
                  href={routeFor(lang, slug)}
                  key={slug}
                  data-reveal="up"
                >
                  <div className="service-card-image">
                    <ReferenceImage
                      src={serviceImages[slug]}
                      alt={service.alt}
                      lang={lang}
                      sizes="(max-width: 800px) 100vw, 50vw"
                    />
                  </div>
                  <div className="service-card-content">
                      <h3>{serviceNames[lang][slug]}</h3>
                      <p className="desert-service-description">{service.description}</p>
                      <span className="service-card-link">
                        {copy.explore}
                        <span aria-hidden="true">↗</span>
                      </span>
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

      {/* Portfolio and catalogue information: intentionally no invented projects or downloads. */}
      <section
        id="projects"
        className="rukn-materials-projects section-pad"
        aria-labelledby="rukn-projects-heading"
      >
        <div className="page-width rukn-materials-grid">
          <div data-reveal="up">
            <p className="eyebrow eyebrow-light">{copy.projects}</p>
            <h2 id="rukn-projects-heading">
              {isArabic ? "أعمال تُبنى على الثقة" : "Built around your vision"}
            </h2>
            <p className="rukn-materials-description">
              {isArabic
                ? "نعرض خبراتنا ومجالات عملنا بوضوح، وستُضاف دراسات الحالات وصور المشاريع المنفذة بعد اعتمادها من الشركة. لا تمثل الصور التوضيحية في الموقع مشاريع منفذة باسم ركن المشاريع المتنوعة."
                : "Discover the disciplines behind our work. Verified project case studies and photographs will be added when approved by the company. Illustrative images elsewhere on this website are not presented as completed Rukn projects."}
            </p>
            <a className="rukn-materials-outline-link" href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer">
              {isArabic ? "ناقش مشروعك معنا" : "Discuss your project"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="rukn-materials-project-aside" data-reveal="up">
            <p>{isArabic ? "من الرؤية إلى التنفيذ والعناية" : "From concept to delivery and ongoing care"}</p>
            <div className="rukn-materials-milestones">
              {(isArabic
                ? ["التصميم والتخطيط", "الإنشاء والتوريد والتركيب", "الصيانة والتجديد"]
                : ["Design & planning", "Construction, supply & installation", "Maintenance & renovation"]
              ).map((item, index) => (
                <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="catalogues"
        className="rukn-materials-catalogues section-pad"
        aria-labelledby="rukn-catalogues-heading"
      >
        <div className="page-width rukn-materials-catalogues-inner" data-reveal="up">
          <div>
            <p className="eyebrow">{copy.catalogues}</p>
            <h2 id="rukn-catalogues-heading">
              {isArabic ? "التجهيزات تبدأ بالتفاصيل" : "The details make the difference"}
            </h2>
            <p>
              {isArabic
                ? "هل تبحث عن معدات أو إكسسوارات أو قطع غيار للمسابح والمساحات المائية؟ تواصل معنا لمناقشة احتياجك والمواصفات المطلوبة. ستُتاح الكتالوجات المعتمدة للتنزيل عند تزويدنا بها."
                : "Looking for pool, wellness or water-feature equipment, accessories or spare parts? Contact our team about your requirements and specifications. Approved catalogues will be available to download once supplied."}
            </p>
          </div>
          <a className="rukn-materials-cta" href={contactDetails.emailHref}>
            {isArabic ? "استفسر عن المعدات والكتالوجات" : "Enquire about equipment & catalogues"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <style>{`
        .rukn-materials-projects { background: var(--deep-brown); color: var(--limestone); scroll-margin-top: 110px; }
        .rukn-materials-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: clamp(40px, 8vw, 130px); align-items: center; }
        .rukn-materials-projects h2, .rukn-materials-catalogues h2 { font-size: clamp(2rem, 4.6vw, 4.75rem); line-height: 1.13; letter-spacing: -.035em; margin: 18px 0 24px; }
        .rukn-materials-description { max-width: 650px; color: rgba(248,243,235,.78); font-size: clamp(1rem, 1.45vw, 1.17rem); line-height: 1.9; }
        .rukn-materials-outline-link { display: inline-flex; align-items: center; gap: 28px; border-bottom: 1px solid var(--bronze); color: var(--limestone); text-decoration: none; padding: 14px 0; margin-top: 22px; font-weight: 600; }
        .rukn-materials-outline-link span { color: var(--desert-sand); }
        .rukn-materials-project-aside { border: 1px solid rgba(248,243,235,.23); padding: clamp(24px, 3.4vw, 50px); background: rgba(248,243,235,.025); }
        .rukn-materials-ornament { display: block; color: var(--bronze); font-family: Georgia, serif; font-size: clamp(2.6rem, 6vw, 5.4rem); line-height: 1; letter-spacing: -.08em; }
        .rukn-materials-project-aside > p { color: rgba(248,243,235,.83); line-height: 1.7; margin: 20px 0 28px; }
        .rukn-materials-milestones { border-top: 1px solid rgba(248,243,235,.25); }
        .rukn-materials-milestones > div { display: flex; gap: 24px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid rgba(248,243,235,.16); }
        .rukn-materials-milestones span { color: var(--bronze); font-size: .76rem; }
        .rukn-materials-milestones strong { font-size: 1rem; font-weight: 500; line-height: 1.5; }
        .rukn-materials-catalogues { background: var(--limestone); color: var(--deep-brown); scroll-margin-top: 110px; }
        .rukn-materials-catalogues-inner { display: flex; gap: 30px; align-items: end; justify-content: space-between; }
        .rukn-materials-catalogues-inner > div { max-width: 760px; }
        .rukn-materials-catalogues-inner p:not(.eyebrow) { font-size: 1.08rem; line-height: 1.85; color: var(--deep-brown); }
        .rukn-materials-cta { display: inline-flex; align-items: center; justify-content: space-between; gap: 32px; padding: 20px 24px; min-width: 270px; min-height: 62px; box-sizing: border-box; background: var(--deep-brown); color: var(--limestone); text-decoration: none; font-weight: 600; }
        .rukn-materials-cta:hover { background: var(--deep-brown); }
        @media (max-width: 900px) {
          .rukn-materials-grid { grid-template-columns: 1fr; gap: 35px; }
          .rukn-materials-catalogues-inner { flex-direction: column; align-items: stretch; }
          .rukn-materials-cta { min-width: 0; width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) { .rukn-materials-projects *, .rukn-materials-catalogues * { scroll-behavior: auto; } }
      `}</style>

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
<strong dir="ltr">+966 50 260 0068</strong>              </a>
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

function CareersPage({ lang }: { lang: Locale }) {
  const isArabic = lang === "ar";
  return (
    <main id="main" className="careers-page" dir={isArabic ? "rtl" : "ltr"}>
      <section className="section-pad desert-careers-hero">
        <div className="page-width" style={{ paddingBlock: "clamp(35px, 6vw, 95px)" }}>
          <p className="eyebrow eyebrow-light">{isArabic ? "انضم إلى فريقنا" : "JOIN OUR TEAM"}</p>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.1, marginBlock: 22 }}>
            {isArabic ? "الوظائف" : "Careers"}
          </h1>
          <p style={{ maxWidth: 680, lineHeight: 1.8 }}>
            {isArabic
              ? "هل ترغب بالعمل معنا؟ أرسل بياناتك وسيرتك الذاتية لمراجعتها عند توفر فرص مناسبة. إرسال الطلب لا يضمن وظيفة."
              : "Interested in working with us? Send your details and CV for consideration when a suitable opportunity arises. Applying does not guarantee employment."}
          </p>
        </div>
      </section>
      <section className="section-pad desert-careers-body">
        <div className="page-width" style={{ maxWidth: 900 }}>
          <CareersForm lang={lang} />
        </div>
      </section>
    </main>
  );
}

type ServiceFeature = {
  subtitle: string;
  headline: string;
  lead: string;
  applicationsTitle: string;
  applications: string[];
  systemsTitle: string;
  systems: string[];
  note: string;
};

const serviceFeatures: Record<Locale, Record<ServiceSlug, ServiceFeature>> = {
  en: {
    "swimming-pools": {
      subtitle: "POOL ENGINEERING & WELLNESS",
      headline: "A water space that belongs to the architecture.",
      lead: "Whether for a private residence or a hospitality and leisure setting, pool design involves more than choosing a shape. Layout, water level, surface finishes and equipment access work together to create a coherent installation.",
      applicationsTitle: "Pool applications",
      applications: ["Private residential pools", "Hospitality and leisure pools", "Pool upgrades and refurbishment"],
      systemsTitle: "Systems & components to discuss",
      systems: ["Filtration and circulation equipment", "Water treatment and lighting", "Ladders, fittings and accessories"],
      note: "The final design and technical specification are established for each site.",
    },
    sauna: {
      subtitle: "HEAT, COMFORT & CONTROL",
      headline: "Warmth, stillness and a space for restoration.",
      lead: "The atmosphere begins with the room itself: appropriate interior materials, seating arrangements and the relationship between heating, ventilation and controls. We consider these elements together when planning each installation.",
      applicationsTitle: "Space planning",
      applications: ["Dry sauna spaces", "Steam and hammam-style rooms", "Private and hospitality wellness areas"],
      systemsTitle: "Systems & components to discuss",
      systems: ["Heaters and steam generators", "Controls, benches and doors", "Ventilation, insulation and finishes"],
      note: "System selection depends on use, room conditions and manufacturer specifications.",
    },
    "jacuzzi-spa": {
      subtitle: "HYDROTHERAPY & SPA",
      headline: "Thoughtful spaces for water and relaxation.",
      lead: "Good spa planning balances the bathing experience with the equipment that supports it. We consider ease of access, water circulation, jet positioning and how the installation will be maintained over time.",
      applicationsTitle: "Spa applications",
      applications: ["Residential jacuzzi spaces", "Wellness and hospitality spa areas", "Existing spa improvements"],
      systemsTitle: "Systems & components to discuss",
      systems: ["Hydrotherapy jets and pumps", "Heating, filtration and controls", "Shell fittings and replacement components"],
      note: "Equipment and layout are selected to suit the intended installation.",
    },
    "water-fountains": {
      subtitle: "ARCHITECTURAL WATER FEATURES",
      headline: "When water becomes the defining detail.",
      lead: "A fountain can act as the centrepiece of an entrance or as a quieter element in a courtyard. The form of the feature, pace of the water and its surroundings give the design its individual character.",
      applicationsTitle: "Design possibilities",
      applications: ["Contemporary entrance fountains", "Architectural waterfalls", "Courtyard and landscape water features"],
      systemsTitle: "Systems & components to discuss",
      systems: ["Pumps, nozzles and circulation", "Lighting and control systems", "Waterproofing and feature finishes"],
      note: "Illustrative imagery is not evidence of a completed company project.",
    },
    landscaping: {
      subtitle: "OUTDOOR ENVIRONMENTS",
      headline: "Architecture and landscape in one composition.",
      lead: "An outdoor space should offer more than planting alone. Thoughtful paths, shade, seating and a coherent planting arrangement contribute to an environment that suits how people use the site.",
      applicationsTitle: "Outdoor design elements",
      applications: ["Gardens and planted areas", "Paths, terraces and outdoor finishes", "Courtyards and leisure settings"],
      systemsTitle: "Systems & components to discuss",
      systems: ["Irrigation and water management", "Outdoor and feature lighting", "Planting, edging and landscape accessories"],
      note: "Planting and material choices depend on local conditions and the approved design.",
    },
    "maintenance-renovation": {
      subtitle: "LONG-TERM PERFORMANCE",
      headline: "Renew the performance and character of your space.",
      lead: "We focus on understanding the issue before discussing repairs or replacements. Reviewing the existing components and condition of the installation helps establish priorities and a clear maintenance or renovation scope.",
      applicationsTitle: "Maintenance priorities",
      applications: ["Inspections and condition reviews", "Cleaning and operational upkeep", "Repair and refurbishment planning"],
      systemsTitle: "Systems & components to discuss",
      systems: ["Pump and filter servicing", "Leak investigation and fittings", "Surface repairs and equipment replacement"],
      note: "Repair recommendations follow site inspection and technical assessment.",
    },
    "equipment-spare-parts": {
      subtitle: "TECHNICAL SUPPLY & SUPPORT",
      headline: "Equipment selected with the system in mind.",
      lead: "From pumps and filters to heating, controls and fittings, we discuss each category in relation to the particular installation. Selection depends on the equipment data, intended function and product availability.",
      applicationsTitle: "Product groups",
      applications: ["Pool and water-feature equipment", "Spa and wellness components", "Operational accessories and consumables"],
      systemsTitle: "Components to enquire about",
      systems: ["Pumps, filters and water treatment", "Heating and automation components", "Fittings, accessories and spare parts"],
      note: "Product availability, brands and specifications are confirmed on enquiry; no stock is implied.",
    },
  },
  ar: {
    "swimming-pools": {
      subtitle: "هندسة المسابح والعناية بالمياه",
      headline: "مساحة مائية تُشكّل تفاصيل الحياة.",
      lead: "سواء كان المسبح جزءاً من منزل أو مرفق للضيافة والترفيه، نولي اهتماماً لتوزيع المساحة ومنسوب المياه والتشطيبات وسهولة الوصول إلى المعدات. كل عنصر يكمل الآخر للوصول إلى حل متجانس مع الموقع.",
      applicationsTitle: "أنواع الاستخدام",
      applications: ["المسابح السكنية الخاصة", "مسابح الضيافة والترفيه", "تطوير المسابح القائمة وتجديدها"],
      systemsTitle: "الأنظمة والمكونات محل الدراسة",
      systems: ["معدات الترشيح وتدوير المياه", "معالجة المياه والإضاءة", "السلالم والوصلات والإكسسوارات"],
      note: "يُحدد التصميم النهائي والمواصفات الفنية بحسب متطلبات كل موقع.",
    },
    sauna: {
      subtitle: "الحرارة والراحة والتحكم",
      headline: "دفء ينسجم مع هدوء المكان.",
      lead: "تجربة الاسترخاء تبدأ من المساحة نفسها: مواد داخلية ملائمة، توزيع عملي للمقاعد، وتكامل بين التجهيزات والتهوية والتحكم. نراعي هذه التفاصيل عند اختيار الحل لكل موقع.",
      applicationsTitle: "تخطيط المساحات",
      applications: ["غرف الساونا الجافة", "غرف البخار والحمام", "مرافق الاستجمام الخاصة والفندقية"],
      systemsTitle: "الأنظمة والمكونات محل الدراسة",
      systems: ["السخانات ومولدات البخار", "وحدات التحكم والمقاعد والأبواب", "التهوية والعزل والتشطيبات"],
      note: "يعتمد اختيار النظام على طبيعة الاستخدام وظروف الغرفة ومواصفات الشركة المصنعة.",
    },
    "jacuzzi-spa": {
      subtitle: "العلاج المائي والاستجمام",
      headline: "تجربة استجمام تجمع الماء والراحة.",
      lead: "نحوّل فكرة الاسترخاء إلى توزيع عملي للمساحة والتجهيزات، مع مراعاة حركة المياه والوصول إلى الحوض وإمكانية العناية بالمكونات على المدى الطويل.",
      applicationsTitle: "مجالات الاستخدام",
      applications: ["الجاكوزي السكني", "مناطق السبا في مرافق الضيافة", "تحديث مرافق السبا القائمة"],
      systemsTitle: "الأنظمة والمكونات محل الدراسة",
      systems: ["النفاثات والمضخات المائية", "التسخين والترشيح والتحكم", "الوصلات وقطع الغيار"],
      note: "تُختار المعدات والتوزيعات وفق طبيعة التركيب المقصود.",
    },
    "water-fountains": {
      subtitle: "العناصر المائية المعمارية",
      headline: "حين تصنع حركة المياه حضور المكان.",
      lead: "قد يكون العنصر المائي نقطة محورية للمداخل أو تفصيلاً هادئاً في الفناء. ننظر إلى تدفق الماء وإيقاعه والمشهد المحيط به، حتى ينسجم التصميم مع العمارة والاستخدام.",
      applicationsTitle: "خيارات التصميم",
      applications: ["نوافير المداخل المعاصرة", "الشلالات المعمارية", "العناصر المائية في الساحات والحدائق"],
      systemsTitle: "الأنظمة والمكونات محل الدراسة",
      systems: ["المضخات والفوهات والتدوير", "الإضاءة وأنظمة التحكم", "العزل المائي وتشطيبات العناصر"],
      note: "الصور التوضيحية لا تعني أن الشركة نفذت المشاريع الظاهرة فيها.",
    },
    landscaping: {
      subtitle: "تصميم البيئات الخارجية",
      headline: "الطبيعة والعمارة في مشهد واحد.",
      lead: "تجمع الحديقة المدروسة بين الجمال والحركة والظل والخصوصية. نهتم بتكوين مساحات قابلة للاستخدام، لا مجرد إضافة النباتات، مع مراعاة ظروف المكان والاحتياجات التشغيلية.",
      applicationsTitle: "عناصر التصميم الخارجي",
      applications: ["الحدائق والمناطق المزروعة", "الممرات والجلسات والتشطيبات الخارجية", "الساحات ومرافق الاستجمام"],
      systemsTitle: "الأنظمة والمكونات محل الدراسة",
      systems: ["الري وإدارة المياه", "الإضاءة الخارجية وإبراز العناصر", "الزراعة والحواف والإكسسوارات"],
      note: "تعتمد النباتات والمواد على الظروف المحلية والتصميم المعتمد.",
    },
    "maintenance-renovation": {
      subtitle: "استدامة الأداء",
      headline: "تجديد مدروس يحافظ على قيمة المكان.",
      lead: "نركّز على فهم سبب المشكلة قبل اقتراح الصيانة أو الاستبدال، مع مراجعة حالة المكونات والتجهيزات. يساعد ذلك على تحديد الأولويات ووضع نطاق واضح للعناية المطلوبة.",
      applicationsTitle: "أولويات الصيانة",
      applications: ["الفحص وتقييم الحالة", "التنظيف والعناية التشغيلية", "التخطيط للإصلاح والترميم"],
      systemsTitle: "الأنظمة والمكونات محل الدراسة",
      systems: ["صيانة المضخات والمرشحات", "فحص التسربات والوصلات", "إصلاح الأسطح واستبدال المعدات"],
      note: "تُحدد توصيات الإصلاح بعد معاينة الموقع وتقييمه فنياً.",
    },
    "equipment-spare-parts": {
      subtitle: "التوريد والدعم الفني",
      headline: "تجهيزات تُختار بعناية لكل استخدام.",
      lead: "من معدات التدوير والترشيح إلى التحكم والتسخين والملحقات، نناقش الفئات التي يحتاج إليها النظام القائم أو المشروع الجديد. يعتمد الاختيار النهائي على البيانات الفنية والتوفر.",
      applicationsTitle: "مجموعات المنتجات",
      applications: ["معدات المسابح والعناصر المائية", "مكونات السبا ومرافق الاستجمام", "الإكسسوارات والمستلزمات التشغيلية"],
      systemsTitle: "مكونات يمكن الاستفسار عنها",
      systems: ["المضخات والمرشحات ومعالجة المياه", "التسخين والتحكم الآلي", "الوصلات والإكسسوارات وقطع الغيار"],
      note: "تُؤكد العلامات التجارية والتوفر والمواصفات عند الاستفسار؛ ولا يُفترض توفر مخزون محدد.",
    },
  },
};

const serviceDetailPhotos: Partial<Record<ServiceSlug, { src: string; en: string; ar: string }>> = {
  "jacuzzi-spa": {
    src: "/images/services/jacuzzi-hydrotherapy.webp",
    en: "Illustrative detail of a spa hydrotherapy installation",
    ar: "صورة توضيحية لتفاصيل نظام العلاج المائي",
  },
  "water-fountains": {
    src: "/images/services/waterfall-feature.webp",
    en: "Illustrative architectural water feature",
    ar: "صورة توضيحية لعنصر مائي معماري",
  },
  "maintenance-renovation": {
    src: "/images/services/pump-servicing.webp",
    en: "Illustrative maintenance of water equipment",
    ar: "صورة توضيحية لأعمال صيانة المعدات المائية",
  },
  "equipment-spare-parts": {
    src: "/images/services/water-heating-equipment.webp",
    en: "Illustrative pool filtration equipment and spare parts",
    ar: "صورة توضيحية لمعدات ترشيح المياه وقطع الغيار",
  },
};

function ServicePage({ lang, slug }: { lang: Locale; slug: ServiceSlug }) {
  const copy = labels[lang];
  const service = serviceContent[lang][slug];
  const feature = serviceFeatures[lang][slug];
  const isArabic = lang === "ar";
  const serviceNumber = String(serviceSlugs.indexOf(slug) + 1).padStart(2, "0");
  const relatedServices = relatedServiceSlugs[slug];
  const detailPhoto = serviceDetailPhotos[slug] ?? { src: serviceImages[slug], en: serviceContent.en[slug].alt, ar: serviceContent.ar[slug].alt };
  const variant = serviceSlugs.indexOf(slug) % 3;

  return (
    <main id="main" className={`service-page service-page-${slug} rukn-service-editorial rukn-service-variant-${variant}`}>
      <section className="service-hero">
        <div className="service-hero-image">
          <ReferenceImage src={serviceImages[slug]} alt={service.alt} lang={lang} priority sizes="100vw" />
        </div>
        <div className="service-hero-shade" />
        <div className="page-width service-hero-content">
          <div className="breadcrumbs">
            <Link href={`/${lang}`}>{copy.home}</Link>
            <span aria-hidden="true">/</span>
            <span>{serviceNames[lang][slug]}</span>
          </div>
          <p className="eyebrow eyebrow-light">{feature.subtitle}</p>
          <h1>{service.title}</h1>
          <p>{service.introduction}</p>
          <Link className="button button-light" href={`/${lang}#contact`}>{copy.contact} <span aria-hidden="true">↗</span></Link>
        </div>
        
        <span className="service-hero-disclaimer">{copy.imageNote}</span>
      </section>

      <section className="rukn-service-story section-pad" aria-labelledby={`story-${slug}`}>
        <div className="page-width rukn-service-story-grid">
          <div className="rukn-service-story-lead">
            <p className="eyebrow">{service.overviewTitle}</p>
            <h2 id={`story-${slug}`}>{feature.headline}</h2>
            <p>{feature.lead}</p>
          </div>
          <div className="rukn-service-story-aside">
            
            <p>{service.overview}</p>
            <p className="rukn-service-subnote">{feature.note}</p>
          </div>
        </div>
      </section>

      <section className="rukn-service-applications section-pad" aria-labelledby={`applications-${slug}`}>
        <div className="page-width rukn-applications-layout">
          <div className="rukn-applications-heading">
            <p className="eyebrow eyebrow-light">{serviceNames[lang][slug]}</p>
            <h2 id={`applications-${slug}`}>{feature.applicationsTitle}</h2>
            
          </div>
          <ol className="rukn-applications-list">
            {feature.applications.map((item, index) => (
              <li key={item}><span dir="ltr">0{index + 1}</span><strong>{item}</strong><span aria-hidden="true">↗</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rukn-service-delivery section-pad" aria-labelledby={`delivery-${slug}`}>
        <div className="page-width">
          <div className="rukn-delivery-heading">
            <div>
              <p className="eyebrow">{service.workTitle}</p>
              <h2 id={`delivery-${slug}`}>{isArabic ? "ما نقدّمه" : "What we deliver"}</h2>
            </div>
            
          </div>
          <div className="rukn-delivery-grid">
            {service.work.map((item, index) => (
              <article className="rukn-delivery-item" key={item}>
                <span dir="ltr">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rukn-service-technical section-pad" aria-labelledby={`technical-${slug}`}>
        <div className="page-width rukn-technical-grid">
          <div className="rukn-technical-copy">
            <p className="eyebrow">{service.equipmentTitle}</p>
            <h2 id={`technical-${slug}`}>{feature.systemsTitle}</h2>
            <p>{service.equipment}</p>
            <ul className="rukn-technical-list">{feature.systems.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="text-link text-link-dark" href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer">{copy.whatsapp} <span aria-hidden="true">↗</span></a>
          </div>
          {detailPhoto ? (
            <div className="rukn-technical-visual">
              <Image src={detailPhoto.src} alt={isArabic ? detailPhoto.ar : detailPhoto.en} fill sizes="(max-width: 800px) 100vw, 42vw" className="cover-image" />
              <span className="reference-tag">{copy.reference}</span>
            </div>
          ) : (
            <div className="rukn-technical-diagram" aria-label={isArabic ? "ملخص مجالات الخدمة" : "Service disciplines summary"}>
              <span className="rukn-technical-diagram-mark" aria-hidden="true">{serviceNumber}</span>
              <span>{serviceNames[lang][slug]}</span>
              <div className="rukn-diagram-lines" aria-hidden="true"><i/><i/><i/></div>
              <p>{feature.note}</p>
            </div>
          )}
        </div>
      </section>

      <section className="related-services-section section-pad">
        <div className="page-width">
          <div className="section-heading"><div><p className="eyebrow">{copy.services}</p><h2>{copy.relatedServices}</h2></div></div>
          <nav className="related-services-list" aria-label={copy.relatedServices}>
            {relatedServices.map((relatedSlug) => <Link href={routeFor(lang, relatedSlug)} key={relatedSlug}><span>{serviceNames[lang][relatedSlug]}</span><span aria-hidden="true">↗</span></Link>)}
          </nav>
        </div>
      </section>
      <section className="service-cta">
        <div className="page-width service-cta-inner">
          <div><p className="eyebrow eyebrow-light">{copy.contact}</p><h2>{isArabic ? "لنناقش تفاصيل مشروعك" : "Let's discuss your requirements"}</h2></div>
          <Link className="button button-light" href={`/${lang}#contact`}>{copy.contact}<span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <style>{`
        .rukn-service-editorial { --service-ink:var(--deep-brown); --service-cream:var(--limestone); --service-gold:var(--deep-brown); }
        .rukn-service-editorial h2 { text-wrap:balance; }
        .rukn-service-story { background:var(--service-cream); color:var(--service-ink); }
        .rukn-service-story-grid { display:grid; grid-template-columns:minmax(0,1.45fr) minmax(0,.75fr); gap:clamp(28px,6vw,100px); align-items:end; }
        .rukn-service-story-lead h2 { font-size:clamp(2.25rem,5.1vw,5.3rem); line-height:1.1; letter-spacing:-.04em; margin:22px 0; }
        .rukn-service-story-lead > p:last-child { font-size:clamp(1rem,1.45vw,1.25rem); line-height:1.85; max-width:700px; color:var(--deep-brown); }
        .rukn-service-story-aside { border-inline-start:2px solid var(--service-gold); padding-inline-start:25px; line-height:1.85; color:var(--deep-brown); }
        .rukn-service-aside-index { color:var(--service-gold); font-size:.8rem; letter-spacing:.18em; }
        .rukn-service-subnote { font-size:.85rem; opacity:.75; }
        .rukn-service-applications { background:var(--service-ink); color: var(--limestone); }
        .rukn-applications-layout { display:grid; grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr); gap:clamp(30px,7vw,110px); }
        .rukn-applications-heading h2 { font-size:clamp(2.1rem,4vw,4.5rem); line-height:1.12; margin:20px 0; }
        .rukn-applications-heading > p:last-child { opacity:.7; line-height:1.8; }
        .rukn-applications-list { list-style:none; padding:0; margin:0; }
        .rukn-applications-list li { display:flex; align-items:center; gap:20px; padding:23px 0; border-bottom:1px solid #F8F3EB35; }
        .rukn-applications-list li:first-child { border-top:1px solid #F8F3EB35; }
        .rukn-applications-list li > span:first-child { color:var(--desert-sand); font-size:.82rem; }
        .rukn-applications-list strong { flex:1; font-weight:500; font-size:clamp(1rem,1.5vw,1.4rem); }
        .rukn-applications-list li > span:last-child { color:var(--desert-sand); }
        .rukn-service-delivery { background:var(--limestone); }
        .rukn-delivery-heading { display:flex; align-items:end; justify-content:space-between; gap:35px; margin-bottom:42px; }
        .rukn-delivery-heading h2 { font-size:clamp(2rem,3.6vw,4rem); line-height:1.13; max-width:760px; margin-top:16px; }
        .rukn-delivery-heading > p { max-width:365px; line-height:1.8; color:var(--deep-brown); }
        .rukn-delivery-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1px; background:var(--desert-sand); border:1px solid var(--desert-sand); }
        .rukn-delivery-item { background:var(--limestone); padding:clamp(18px,2.5vw,36px); min-height:150px; }
        .rukn-delivery-item > span { color:var(--service-gold); font-size:.8rem; }
        .rukn-delivery-item h3 { font-size:clamp(1rem,1.3vw,1.3rem); line-height:1.45; margin-top:20px; font-weight:600; }
        .rukn-service-technical { background:var(--service-cream); }
        .rukn-technical-grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,.9fr); gap:clamp(30px,6vw,90px); align-items:center; }
        .rukn-technical-copy h2 { font-size:clamp(2rem,3.8vw,4rem); line-height:1.15; margin:18px 0; }
        .rukn-technical-copy > p:not(.eyebrow) { line-height:1.85; color:var(--deep-brown); }
        .rukn-technical-list { padding-inline-start:20px; margin:24px 0 30px; line-height:1.9; }
        .rukn-technical-list li { padding-inline-start:5px; margin:7px 0; }
        .rukn-technical-list li::marker { color:var(--service-gold); }
        .rukn-technical-visual { position:relative; min-height:380px; aspect-ratio:4/3; overflow:hidden; }
        .rukn-technical-diagram { background:var(--deep-brown); color:var(--limestone); min-height:400px; display:flex; flex-direction:column; align-items:flex-start; justify-content:space-between; padding:clamp(25px,4vw,52px); overflow:hidden; }
        .rukn-technical-diagram-mark { font-size:clamp(6rem,14vw,12rem); font-weight:300; line-height:.9; color:var(--desert-sand); letter-spacing:-.1em; }
        .rukn-technical-diagram > span:nth-child(2) { font-size:clamp(1.3rem,2.5vw,2.5rem); }
        .rukn-technical-diagram p { font-size:.9rem; opacity:.7; line-height:1.7; }
        .rukn-diagram-lines { width:100%; display:flex; gap:8px; }
        .rukn-diagram-lines i { height:2px; background:var(--bronze); flex:1; opacity:.5; }
        .rukn-service-variant-1 .rukn-service-story-grid { grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr); }
        .rukn-service-variant-1 .rukn-service-story-lead { grid-column:2; grid-row:1; }
        .rukn-service-variant-1 .rukn-service-story-aside { grid-column:1; grid-row:1; }
        .rukn-service-variant-1 .rukn-applications-heading { grid-column:2; grid-row:1; }
        .rukn-service-variant-1 .rukn-applications-list { grid-column:1; grid-row:1; }
        .rukn-service-variant-2 .rukn-technical-copy { grid-column:2; grid-row:1; }
        .rukn-service-variant-2 .rukn-technical-visual, .rukn-service-variant-2 .rukn-technical-diagram { grid-column:1; grid-row:1; }
        @media(max-width:800px) {
          .rukn-service-story-grid,.rukn-applications-layout,.rukn-technical-grid,.rukn-service-variant-1 .rukn-service-story-grid { grid-template-columns:minmax(0,1fr); }
          .rukn-service-variant-1 .rukn-service-story-lead,.rukn-service-variant-1 .rukn-service-story-aside,.rukn-service-variant-1 .rukn-applications-heading,.rukn-service-variant-1 .rukn-applications-list,.rukn-service-variant-2 .rukn-technical-copy,.rukn-service-variant-2 .rukn-technical-visual,.rukn-service-variant-2 .rukn-technical-diagram { grid-column:auto; grid-row:auto; }
          .rukn-delivery-heading { display:block; }
          .rukn-delivery-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .rukn-technical-visual { min-height:260px; }
        }
        @media(max-width:520px) { .rukn-delivery-grid { grid-template-columns:1fr; } .rukn-delivery-item { min-height:90px; } .rukn-service-story-lead h2 { letter-spacing:-.025em; } }
      `}</style>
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
  const isCareers = slug?.length === 1 && slug[0] === "careers";
  if (slug && !isCareers) {
    if (slug.length !== 1 || !isServiceSlug(slug[0])) notFound();
    currentSlug = slug[0];
  }

  return (
    <SiteFrame lang={lang} currentSlug={currentSlug} isCareers={isCareers}>
      {isCareers ? <CareersPage lang={lang} /> : currentSlug ? <ServicePage lang={lang} slug={currentSlug} /> : <HomePage lang={lang} />}
    </SiteFrame>
  );
}
