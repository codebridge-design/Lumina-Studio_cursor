"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          threshold: 0.12,
        }
      );

      document.querySelectorAll(".reveal").forEach((el, index) => {
        (el as HTMLElement).style.transitionDelay = `${Math.min(index * 40, 240)}ms`;
        observer.observe(el);
      });

      return () => observer.disconnect();
    } else {
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
    }
  }, []);

  useEffect(() => {
    // FAQ accordion
    const faqItems = document.querySelectorAll(".faq-item");
    const handleFaqClick = (item: Element) => {
      return () => {
        const isExpanded = item.getAttribute("aria-expanded") === "true";
        faqItems.forEach((other) => {
          if (other !== item) {
            other.setAttribute("aria-expanded", "false");
            other.classList.remove("is-open");
          }
        });
        item.setAttribute("aria-expanded", String(!isExpanded));
        if (!isExpanded) {
          item.classList.add("is-open");
        } else {
          item.classList.remove("is-open");
        }
      };
    };

    const cleanups: Array<() => void> = [];
    faqItems.forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      item.setAttribute("aria-label", "Toggle answer");
      const handler = handleFaqClick(item);
      item.addEventListener("click", handler);
      cleanups.push(() => item.removeEventListener("click", handler));
    });

    // Service card expansion
    document.querySelectorAll(".service-card").forEach((card) => {
      const learn = card.querySelector(".card-learn");
      if (!learn) return;

      const handler = (event: Event) => {
        event.stopPropagation();
        card.classList.toggle("service-card--expanded");
      };
      learn.addEventListener("click", handler);
      cleanups.push(() => learn.removeEventListener("click", handler));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
