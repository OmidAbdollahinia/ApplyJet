"use client";

import { useEffect } from "react";

const revealSelector = "main#main > section.section";

export function MotionRevealController() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("motion-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 },
    );

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        section.classList.add("motion-revealed");
        return;
      }
      section.classList.add("motion-reveal-ready");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
