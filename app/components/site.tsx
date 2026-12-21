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

type SiteProps = {
  lang: Locale;
  currentSlug?: ServiceSlug;
};

function serviceHref(lang: Locale, slug: ServiceSlug) {
  return `/${lang}/${slug}`;
}

export function SiteHeader({ lang, currentSlug }: SiteProps) {
  const copy = labels[lang];
  const otherLang: Locale = lang === "ar" ? "en" : "ar";
  const homeHref = `/${lang}`;
  const quoteHref = `${homeHref}#quote`;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="brand"
          href={homeHref}
          aria-label={`${copy.company} — ${copy.home}`}
        >
          <Image
            src="/images/rukn-logo.jfif"
            alt={copy.company}
            width={72}
            height={72}
            priority
            unoptimized
            className="brand-logo"
          />
          <span className="brand-name">{copy.company}</span>
        </Link>

        <nav className="desktop-nav" aria-label={copy.navServices}>
          <Link className={!currentSlug ? "nav-link active" : "nav-link"} href={homeHref}>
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
            {copy.projects}
          </Link>
          <Link className="nav-link" href={`${homeHref}#catalogues`}>
            {copy.catalogues}
          </Link>
          <Link className="nav-link" href={`${homeHref}#contact`}>
            {copy.contact}
          </Link>
        </nav>

        <div className="header-actions">
          <Link
            className="language-link"
            href={`/${otherLang}${currentSlug ? `/${currentSlug}` : ""}`}
            aria-label={copy.languageLabel}
            hrefLang={otherLang}
          >
            {copy.language}
          </Link>
          <Link className="button button-small button-light" href={quoteHref}>
            {copy.quote}
          </Link>
        </div>

        <details className="mobile-menu">
          <summary aria-label={copy.menu}>
            <span className="menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="sr-only">{copy.menu}</span>
          </summary>
          <nav className="mobile-nav" aria-label={copy.navServices}>
            <Link href={homeHref}>{copy.home}</Link>
            <details className="mobile-services-dropdown">
              <summary>{copy.services}</summary>
              <div>
                {serviceSlugs.map((slug) => (
                  <Link href={serviceHref(lang, slug)} key={slug}>
                    {serviceNames[lang][slug]}
                  </Link>
                ))}
              </div>
            </details>
            <Link href={`${homeHref}#about`}>{copy.about}</Link>
            <Link href={`${homeHref}#projects`}>{copy.projects}</Link>
            <Link href={`${homeHref}#catalogues`}>{copy.catalogues}</Link>
            <Link href={quoteHref}>{copy.quote}</Link>
            <Link href={`${homeHref}#contact`}>{copy.contact}</Link>
            <Link href={`/${otherLang}${currentSlug ? `/${currentSlug}` : ""}`}>
              {copy.language}
            </Link>
            <a
              className="button button-dark"
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              {copy.whatsapp}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter({ lang }: SiteProps) {
  const copy = labels[lang];
  const isArabic = lang === "ar";

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="footer-brand" href={`/${lang}`}>
            <Image
              src="/images/rukn-logo.jfif"
              alt={copy.company}
              width={72}
              height={72}
              unoptimized
              className="footer-logo"
            />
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
        </div>

        <div className="footer-column">
          <h2>{copy.contact}</h2>
          <a href={contactDetails.phoneHref} dir="ltr">
            {contactDetails.phone}
          </a>
          <a href={contactDetails.emailHref}>{contactDetails.email}</a>
          <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
            {copy.whatsapp}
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
        <span>{isArabic ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia"}</span>
      </div>
    </footer>
  );
}

export function SiteFrame({
  lang,
  currentSlug,
  children,
}: SiteProps & { children: ReactNode }) {
  return (
    <div className="site-frame" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <a className="skip-link" href="#main">
        {lang === "ar" ? "تجاوز إلى المحتوى" : "Skip to content"}
      </a>
      <SiteHeader lang={lang} currentSlug={currentSlug} />
      {children}
      <SiteFooter lang={lang} />
    </div>
  );
}
