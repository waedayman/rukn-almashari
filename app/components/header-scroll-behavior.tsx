"use client";

import { useEffect } from "react";

export function HeaderScrollBehavior() {
  useEffect(() => {
    const currentHeader = document.querySelector<HTMLElement>(".site-header");
    if (!currentHeader) return;

    function updateHeader() {
      currentHeader?.classList.toggle("site-header-scrolled", window.scrollY > 24);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return null;
}
