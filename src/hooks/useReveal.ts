import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "../lib/gsap";

/**
 * Scroll-triggered reveal for elements inside `root`.
 *  - [data-reveal]   → fades/slides in on its own
 *  - [data-stagger]  → its children are revealed one after another
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((c) => {
        gsap.from(c.children, {
          y: 70,
          opacity: 0,
          scale: 0.95,
          duration: 0.95,
          stagger: 0.13,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: c, start: "top 88%", once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [root]);
}
