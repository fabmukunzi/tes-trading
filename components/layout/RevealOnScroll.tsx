"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades page sections in as they scroll into view.
 * Content is visible by default: only elements that start below the fold are hidden,
 * and only once this script has run, so nothing disappears if JavaScript fails.
 * Skipped entirely for visitors who prefer reduced motion.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main section .container-page > *").forEach((block) => {
      const kids = Array.from(block.children) as HTMLElement[];
      const isGroup = /(^|\s)(grid|divide-y)(\s|$)/.test(block.className) || block.tagName === "OL";
      if (isGroup && kids.length >= 2 && kids.length <= 12) {
        kids.forEach((kid, i) => {
          kid.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
          targets.push(kid);
        });
      } else {
        targets.push(block);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const fold = window.innerHeight * 0.92;
    targets.forEach((el) => {
      if (el.dataset.reveal || el.getBoundingClientRect().top < fold) return;
      el.dataset.reveal = "init";
      observer.observe(el);
    });

    // Never leave content hidden once the observer is gone: un-mark anything still waiting.
    // (React runs effects twice in development; the second run marks them again.)
    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        if (el.dataset.reveal === "init") delete el.dataset.reveal;
      });
    };
  }, [pathname]);

  return null;
}
