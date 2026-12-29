import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { gsap } from "./lib/gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import Featured from "./components/Featured";
import WhyUs from "./components/WhyUs";
import MapSection from "./components/MapSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bar.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    const onMove = (event: MouseEvent) => {
      if (!glow.current) return;
      glow.current.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <div
        ref={glow}
        className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[360px] w-[360px] rounded-full opacity-50 blur-3xl lg:block"
        style={{ background: "radial-gradient(circle, rgba(93,151,255,.13), transparent 68%)" }}
      />
      <div
        ref={bar}
        className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-brand"
      />
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <Featured />
        <WhyUs />
        <MapSection />
        <CTA />
      </main>
      <Footer />
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-5 right-5 z-[65] grid h-12 w-12 place-items-center rounded-full border border-white/80 bg-navy text-white shadow-[0_16px_40px_-10px_rgba(11,27,63,.55)] transition-all duration-500 hover:-translate-y-1 hover:bg-brand active:scale-95 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
