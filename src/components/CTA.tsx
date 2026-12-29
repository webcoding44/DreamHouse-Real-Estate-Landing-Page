import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useReveal } from "../hooks/useReveal";
import Button from "./Button";

export default function CTA() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".cta-orb", {
        y: "random(-18, 18)",
        x: "random(-24, 24)",
        duration: "random(3, 5)",
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
      });
      gsap.from(".cta-box", {
        scale: 0.9,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="cta" className="mx-auto mt-6 max-w-[1100px] px-4 pb-16 sm:px-6">
      <div
        data-reveal
        className="cta-box cta-gradient group relative overflow-hidden rounded-2xl px-6 py-9 shadow-[0_30px_60px_-20px_rgba(30,64,175,0.7)] sm:px-10 md:py-8"
      >
        <div className="cta-orb pointer-events-none absolute -left-10 -top-16 h-44 w-44 rounded-full bg-white/10 blur-xl" />
        <div className="cta-orb pointer-events-none absolute left-1/3 -bottom-20 h-40 w-40 rounded-full bg-sky-300/20 blur-2xl" />
        <div className="cta-orb pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/10 blur-xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(circle at 50% 50%, #000, transparent 70%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000, transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-[1400ms] group-hover:left-[130%]" />

        <div className="relative flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
          <div className="md:flex-1 md:text-center">
            <h2 className="font-display text-[24px] font-semibold tracking-tight text-white sm:text-[26px]">
              Ready to Find Your Dream Home?
            </h2>
            <p className="mt-1 text-[12.5px] text-blue-100/90">
              Let us help you find the perfect place to call your own.
            </p>
          </div>
          <Button variant="white" className="px-8 py-3 text-[13px] !text-brand md:mr-4">
            Get Started
          </Button>
        </div>
      </div>
    </section>
  );
}
