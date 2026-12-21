"use client";

import { useEffect } from "react";

export function ScrollRevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    function showAll() {
      observer?.disconnect();
      root.classList.remove("motion-ready");
      targets.forEach((target) => target.classList.add("is-visible"));
    }

    function observe() {
      observer?.disconnect();
      if (preference.matches) {
        showAll();
        return;
      }

      root.classList.add("motion-ready");
      targets.forEach((target) => target.classList.remove("is-visible"));
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      targets.forEach((target) => observer?.observe(target));
    }

    observe();
    preference.addEventListener("change", observe);
    return () => {
      preference.removeEventListener("change", observe);
      observer?.disconnect();
      root.classList.remove("motion-ready");
      targets.forEach((target) => target.classList.remove("is-visible"));
    };
  }, []);

  return null;
}
