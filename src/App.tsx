import { useLayoutEffect, useRef } from "react";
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

  return (
    <div className="min-h-screen">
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
    </div>
  );
}
