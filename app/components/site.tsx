import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  contactDetails,
  labels,
  managerNames,
  serviceNames,
  serviceSlugs,
  type Locale,
  type ServiceSlug,
} from "@/app/lib/site-data";
import { HeaderScrollBehavior } from "@/app/components/header-scroll-behavior";
import { MobileNavigation } from "@/app/components/mobile-navigation";

type SiteProps = {
  lang: Locale;
  currentSlug?: ServiceSlug;
  isCareers?: boolean;
};

function serviceHref(lang: Locale, slug: ServiceSlug) {
  return `/${lang}/${slug}`;
}

function careersHref(lang: Locale) {
  return `/${lang}/careers`;
}

export function SiteHeader({ lang, currentSlug, isCareers }: SiteProps) {
  const copy = labels[lang];
  const otherLang: Locale = lang === "ar" ? "en" : "ar";
  const homeHref = `/${lang}`;
  const careersLabel = lang === "ar" ? "الوظائف" : "Careers";
  const projectsLabel = lang === "ar" ? "المشاريع" : "Projects";
  const cataloguesLabel = lang === "ar" ? "الكتالوجات" : "Catalogues";

  return (
    <header className="site-header">
      <HeaderScrollBehavior />

      <div className="header-inner">
        <Link
          className="brand"
          href={homeHref}
          aria-label={`${copy.company} — ${copy.home}`}
        >
          <span className="logo-art-frame brand-logo-frame">
            <Image
              src="/images/rukn-logo-brown.webp"
              alt={copy.company}
              width={992}
              height={1005}
              sizes="(max-width: 980px) 62px, 84px"
              className="brand-logo"
            />
          </span>
          <span className="brand-name">{copy.company}</span>
        </Link>

        <nav className="desktop-nav" aria-label={copy.navServices}>
          <Link
            className={!currentSlug && !isCareers ? "nav-link active" : "nav-link"}
            href={homeHref}
          >
            {copy.home}
          </Link>

          <Link className="nav-link" href={`${homeHref}#about`}>
            {copy.about}
          </Link>

          <details className="services-dropdown">
            <summary className="nav-link">
              {copy.services}
              <span aria-hidden="true">⌄</span>
            </summary>

            <div className="services-dropdown-menu">
              {serviceSlugs.map((slug) => (
                <Link
                  className={currentSlug === slug ? "active" : undefined}
                  href={serviceHref(lang, slug)}
                  key={slug}
                  aria-current={currentSlug === slug ? "page" : undefined}
                >
                  {serviceNames[lang][slug]}
                </Link>
              ))}
            </div>
          </details>

          <Link className="nav-link" href={`${homeHref}#projects`}>
            {projectsLabel}
          </Link>

          <Link className="nav-link" href={`${homeHref}#catalogues`}>
            {cataloguesLabel}
          </Link>

          <Link className={isCareers ? "nav-link active" : "nav-link"} href={careersHref(lang)}>
            {careersLabel}
          </Link>

          <Link className="nav-link" href={`${homeHref}#contact`}>
            {copy.contact}
          </Link>
        </nav>

        <div className="header-actions">
          <Link
            className="language-link"
            href={`/${otherLang}${isCareers ? "/careers" : currentSlug ? `/${currentSlug}` : ""}`}
            aria-label={copy.languageLabel}
            hrefLang={otherLang}
          >
            {copy.language}
          </Link>

          <a
            className="button button-small button-light"
            href={contactDetails.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.whatsapp}
          </a>
        </div>

        <MobileNavigation lang={lang} currentSlug={currentSlug} isCareers={isCareers} />
      </div>
    </header>
  );
}

export function SiteFooter({ lang }: SiteProps) {
  const copy = labels[lang];
  const isArabic = lang === "ar";
  const careersLabel = isArabic ? "الوظائف" : "Careers";
  const projectsLabel = isArabic ? "المشاريع" : "Projects";
  const cataloguesLabel = isArabic ? "الكتالوجات" : "Catalogues";

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="footer-brand" href={`/${lang}`}>
            <span className="logo-art-frame footer-logo-frame">
              <Image
                src="/images/rukn-logo-brown.webp"
                alt={copy.company}
                width={992}
                height={1005}
                sizes="116px"
                className="footer-logo"
              />
            </span>

            <span>{copy.company}</span>
          </Link>

          <p>{copy.footerTagline}</p>
        </div>

        <div className="footer-column">
          <h2>{copy.navServices}</h2>

          <Link href={`/${lang}`}>{copy.home}</Link>

          {serviceSlugs.map((slug) => (
            <Link href={serviceHref(lang, slug)} key={slug}>
              {serviceNames[lang][slug]}
            </Link>
          ))}

          <Link href={`/${lang}#projects`}>{projectsLabel}</Link>
          <Link href={`/${lang}#catalogues`}>{cataloguesLabel}</Link>
          <Link href={careersHref(lang)}>{careersLabel}</Link>
        </div>

        <div className="footer-column">
          <h2>{copy.contact}</h2>

          <a href={contactDetails.phoneHref} dir="ltr">
            {contactDetails.phone}
          </a>

          <a href={contactDetails.emailHref}>
            {contactDetails.email}
          </a>

          <a
            href={contactDetails.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.whatsapp}
            {contactDetails.whatsapp && (
              <span dir="ltr"> — {contactDetails.whatsapp}</span>
            )}
          </a>

          <p>
            {isArabic
              ? "حي الياسمين، طريق أنس بن مالك، الرياض"
              : "Al Yasmin District, Anas Bin Malik Road, Riyadh"}
          </p>
        </div>

        <div className="footer-column legal-column">
          <h2>{copy.legal}</h2>

          <p>
            <span>{copy.manager}:</span> {managerNames[lang]}
          </p>

          <p>
            <span>{copy.commercialRegistration}:</span> 7050076301
          </p>

          <p>
            <span>{copy.vat}:</span> 313005417500003
          </p>

          <p>
            <span>{copy.municipalLicense}:</span> 480626962317
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {copy.englishCompany}. {copy.copyright}
        </span>

        <span>
          {isArabic
            ? "الرياض، المملكة العربية السعودية"
            : "Riyadh, Saudi Arabia"}
        </span>
      </div>
    </footer>
  );
}

export function SiteFrame({
  lang,
  currentSlug,
  isCareers,
  children,
}: SiteProps & { children: ReactNode }) {
  return (
    <div
      className="site-frame"
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <a className="skip-link" href="#main">
        {lang === "ar"
          ? "تجاوز إلى المحتوى"
          : "Skip to content"}
      </a>

      <SiteHeader lang={lang} currentSlug={currentSlug} isCareers={isCareers} />

      {children}

      <SiteFooter lang={lang} />
    </div>
  );
}
