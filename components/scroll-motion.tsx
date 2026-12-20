"use client";

import { useEffect } from "react";

const REVEAL_TARGETS = [
  "[data-gsap-reveal]",
  "[data-gsap-image]",
  "[data-gsap-scroll-expand]",
  "[data-gsap-page-expand]",
  ".marketing-index-card",
  ".masterclass-schedule-card",
  ".marketing-hero-title",
  ".marketing-index-hero h1",
  ".marketing-faq-shell h2",
  ".om17-home .om17-section-heading",
  ".pdi-pathway-heading",
  ".road-copy-points > *",
  ".road-copy-cta",
  ".road-journey-tail"
].join(",");

export function ScrollMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_TARGETS));
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("om-scroll-reveal--visible");
        activeObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px 0px 0px", threshold: 0.01 });

    targets.forEach((element) => {
      const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
      const siblingIndex = siblings.length > 1 ? Math.max(0, siblings.indexOf(element)) : 0;
      element.style.setProperty("--om-scroll-reveal-delay", Math.min(siblingIndex * 20, 60) + "ms");
      element.classList.add("om-scroll-reveal");
      if (element.matches("img[data-gsap-image]")) element.classList.add("om-scroll-reveal--image");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
