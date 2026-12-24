"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  contactDetails,
  labels,
  serviceNames,
  serviceSlugs,
  type Locale,
  type ServiceSlug,
} from "@/app/lib/site-data";

type MobileNavigationProps = {
  lang: Locale;
  currentSlug?: ServiceSlug;
  isCareers?: boolean;
};

export function MobileNavigation({
  lang,
  currentSlug,
  isCareers,
}: MobileNavigationProps) {
  const copy = labels[lang];
  const otherLang: Locale = lang === "ar" ? "en" : "ar";

  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const unlockRef = useRef<(() => void) | null>(null);

  const [isOpen, setIsOpen] = useState(false);

  function lockScroll() {
    if (unlockRef.current) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;

    const previousBody = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    html.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    unlockRef.current = () => {
      html.style.overflow = previousHtmlOverflow;
      Object.assign(body.style, previousBody);
      window.scrollTo(0, scrollY);
      unlockRef.current = null;
    };
  }

  function unlockScroll() {
    unlockRef.current?.();
  }

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    lockScroll();
    setIsOpen(true);
  }

  function closeMenu() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    } else {
      unlockScroll();
      setIsOpen(false);
    }
  }

  function toggleMenu() {
    if (dialogRef.current?.open) {
      closeMenu();
    } else {
      openMenu();
    }
  }


useEffect(() => {
  const dialog = dialogRef.current;

  return () => {
    unlockRef.current?.();

    if (dialog?.open) {
      dialog.close();
    }
  };
}, []);

  return (
    <div className="mobile-menu rukn-mobile-menu">
      <button
        ref={buttonRef}
        type="button"
        className="rukn-menu-button"
        aria-label={isOpen ? copy.closeMenu : copy.menu}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={`rukn-mobile-navigation-${lang}`}
        onClick={toggleMenu}
      >
        <span className="rukn-hamburger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id={`rukn-mobile-navigation-${lang}`}
        className="rukn-mobile-dialog"
        dir={lang === "ar" ? "rtl" : "ltr"}
        aria-label={copy.menu}
        onClose={() => {
          unlockScroll();
          setIsOpen(false);
          buttonRef.current?.focus();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="rukn-drawer">
          <div className="rukn-drawer-header">
            <div className="rukn-drawer-brand">
              <span className="rukn-drawer-eyebrow">
                Rukn Almashari Almutanawwia Company
              </span>

              <strong>
                {lang === "ar"
                  ? "شركة ركن المشاريع المتنوعة"
                  : "Rukn Almashari Almutanawwia Company"}
              </strong>
            </div>

            <button
              type="button"
              className="rukn-drawer-close"
              aria-label={copy.closeMenu}
              onClick={closeMenu}
              autoFocus
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6L18 18M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav
            className="rukn-drawer-nav"
            aria-label={copy.menu}
          >
            <Link
              href={`/${lang}`}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{copy.home}</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <div className="rukn-drawer-section">
              <span className="rukn-section-number">
                01 / 07
              </span>

              <span>{copy.services}</span>
            </div>

            {serviceSlugs.map((slug, index) => (
              <Link
                key={slug}
                href={`/${lang}/${slug}`}
                className="rukn-drawer-service"
                aria-current={
                  currentSlug === slug ? "page" : undefined
                }
                onClick={closeMenu}
              >
                <span className="rukn-service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="rukn-service-name">
                  {serviceNames[lang][slug]}
                </span>

                <span
                  className="rukn-service-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Link>
            ))}

            <div className="rukn-drawer-divider" />

            <Link
              href={`/${lang}#about`}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{copy.about}</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href={`/${lang}#projects`}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{lang === "ar" ? "المشاريع" : "Projects"}</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href={`/${lang}#catalogues`}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{lang === "ar" ? "الكتالوجات" : "Catalogues"}</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href={`/${lang}/careers`}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{lang === "ar" ? "الوظائف" : "Careers"}</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href={`/${lang}#contact`}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{copy.contact}</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href={`/${otherLang}${
                isCareers ? "/careers" : currentSlug ? `/${currentSlug}` : ""
              }`}
              hrefLang={otherLang}
              className="rukn-drawer-link"
              onClick={closeMenu}
            >
              <span>{copy.language}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </nav>

          <div className="rukn-drawer-footer">
            <a
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rukn-drawer-whatsapp"
              onClick={closeMenu}
            >
              <span>{copy.whatsapp}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <span className="rukn-drawer-footer-note">
              {lang === "ar"
                ? "الرياض، المملكة العربية السعودية"
                : "Riyadh, Saudi Arabia"}
            </span>
          </div>
        </div>
      </dialog>

      <style>{`
        /* MENU BUTTON */

        .rukn-mobile-menu .rukn-menu-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          padding: 0;
          border: 1px solid rgba(248,243,235,.4);
          border-radius: 0;
          background: rgba(48,39,31,.18);
          color: var(--limestone);
          cursor: pointer;
        }

        .rukn-hamburger {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 22px;
        }

        .rukn-hamburger span {
          display: block;
          width: 100%;
          height: 2px;
          background: currentColor;
        }

        /* FULL-SCREEN MODAL */

        .rukn-mobile-dialog[open] {
          position: fixed !important;
          inset: 0 !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          width: 100vw !important;
          max-width: 100vw !important;
          height: 100vh !important;
          height: 100dvh !important;
          max-height: 100dvh !important;
          box-sizing: border-box !important;
          border: none !important;
          border-radius: 0 !important;
          background: var(--limestone) !important;
          color: var(--deep-brown) !important;
          overflow: hidden !important;
          z-index: 999999 !important;
        }

        .rukn-mobile-dialog:not([open]) {
          display: none !important;
        }

        .rukn-mobile-dialog::backdrop {
          background: rgba(48,39,31,.78);
        }

        /* DRAWER LAYOUT */

        .rukn-drawer {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          overflow: hidden;
          padding:
            max(20px, env(safe-area-inset-top))
            22px
            max(20px, env(safe-area-inset-bottom));
          font-family: inherit;
        }

        .rukn-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-shrink: 0;
          padding-bottom: 22px;
          border-bottom: 1px solid rgba(48,39,31,.16);
        }

        .rukn-drawer-brand {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .rukn-drawer-eyebrow {
          color: var(--deep-brown);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .rukn-drawer-brand strong {
          color: var(--deep-brown);
          font-size: clamp(16px, 4vw, 21px);
          font-weight: 700;
          line-height: 1.4;
        }

        .rukn-drawer-close {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 46px;
          height: 46px;
          border: 1px solid rgba(48,39,31,.25);
          background: transparent;
          color: var(--deep-brown);
          cursor: pointer;
        }

        /* SCROLLABLE NAVIGATION */

        .rukn-drawer-nav {
          display: flex;
          flex-direction: column;
          flex: 1 1 auto;
          min-height: 0;
          width: 100%;
          padding: 20px 0;
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }

        .rukn-drawer-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          min-height: 52px;
          padding: 12px 4px;
          box-sizing: border-box;
          color: var(--deep-brown);
          font-size: 17px;
          font-weight: 600;
          text-decoration: none;
          border-bottom: 1px solid rgba(48,39,31,.08);
        }

        .rukn-drawer-section {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 22px;
          margin-bottom: 12px;
          color: var(--deep-brown);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .rukn-section-number {
          font-size: 11px;
          white-space: nowrap;
        }

        .rukn-drawer-service {
          display: flex;
          align-items: center;
          gap: 13px;
          min-height: 61px;
          padding: 12px 4px;
          color: var(--deep-brown);
          text-decoration: none;
          border-bottom: 1px solid rgba(48,39,31,.10);
          box-sizing: border-box;
        }

        .rukn-service-number {
          flex-shrink: 0;
          color: var(--deep-brown);
          font-size: 12px;
          font-weight: 700;
        }

        .rukn-service-name {
          flex: 1;
          min-width: 0;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .rukn-service-arrow {
          flex-shrink: 0;
          color: var(--deep-brown);
          font-size: 17px;
        }

        .rukn-drawer-service[aria-current="page"] {
          background: rgba(166,123,76,.13);
        }

        .rukn-drawer-divider {
          height: 1px;
          flex-shrink: 0;
          margin: 22px 0 8px;
          background: rgba(48,39,31,.15);
        }

        /* FOOTER */

        .rukn-drawer-footer {
          display: flex;
          flex-direction: column;
          gap: 13px;
          flex-shrink: 0;
          padding-top: 14px;
          border-top: 1px solid rgba(48,39,31,.12);
          background: var(--limestone);
        }

        .rukn-drawer-whatsapp {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 52px;
          padding: 0 20px;
          box-sizing: border-box;
          background: var(--deep-brown);
          color: var(--limestone);
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
        }

        .rukn-drawer-footer-note {
          text-align: center;
          color: var(--deep-brown);
          font-size: 12px;
        }

        .rukn-drawer a:focus-visible,
        .rukn-drawer button:focus-visible {
          outline: 2px solid var(--deep-brown);
          outline-offset: 3px;
        }

        @media (min-width: 1024px) {
          .mobile-menu.rukn-mobile-menu {
            display: none !important;
          }
        }

        @media (max-width: 374px) {
          .rukn-drawer {
            padding-left: 15px;
            padding-right: 15px;
          }

          .rukn-service-name {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}
