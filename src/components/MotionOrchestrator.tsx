import { useLayoutEffect } from "react";

const REVEAL_SELECTOR = [
  ".section h2",
  ".section h3",
  ".section h4",
  ".section p",
  ".section a",
  ".section button",
  ".section label",
  ".section input",
  ".section textarea",
  ".section img",
  ".section .eyebrow",
  ".section .micro",
  ".section .num",
  ".section .env-cap",
  ".footer img",
  ".footer a",
  ".footer .micro",
].join(",");

export function MotionOrchestrator() {
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.setAttribute("data-reveal-visible", ""));
      return;
    }

    const groupedElements = new Map<Element, HTMLElement[]>();

    elements.forEach((element) => {
      const group = element.closest("section, footer") ?? document.body;
      const groupItems = groupedElements.get(group) ?? [];
      groupItems.push(element);
      groupedElements.set(group, groupItems);
    });

    groupedElements.forEach((groupItems) => {
      groupItems.forEach((element, index) => {
        const delay = Math.min(index % 8, 7) * 48;
        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.setAttribute("data-reveal", "");

        if (element.matches("img")) element.setAttribute("data-reveal-kind", "image");
        else if (element.matches("h2, h3, h4")) element.setAttribute("data-reveal-kind", "heading");
        else if (element.matches("a, button, input, textarea")) element.setAttribute("data-reveal-kind", "interactive");
        else element.setAttribute("data-reveal-kind", "copy");
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.setAttribute("data-reveal-visible", "");
          observer.unobserve(element);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
