"use client";

import { useEffect } from "react";

export function LandingScrollReveal() {
  useEffect(() => {
    const page = document.querySelector(".landing-page");
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = page.querySelectorAll<HTMLElement>(".landing-reveal");
    if (elements.length === 0 || !("IntersectionObserver" in window)) return;

    page.classList.add("landing-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("landing-reveal-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      page.classList.remove("landing-motion-ready");
    };
  }, []);

  return null;
}
