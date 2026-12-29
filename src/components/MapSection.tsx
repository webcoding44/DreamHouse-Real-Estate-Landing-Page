import { useLayoutEffect, useRef, useState } from "react";
import { ChevronRight, LocateFixed, Minus, Plus } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useReveal } from "../hooks/useReveal";
import { mapPins } from "../data";
import Button from "./Button";

const pins = [
  { price: "$950K", img: mapPins.a, left: "37%", top: "4%" },
  { price: "$1.2M", img: mapPins.b, left: "79%", top: "36%" },
  { price: "$750K", img: mapPins.c, left: "47%", top: "70%" },
];

const dots = [
  { left: "7%", top: "23%" },
  { left: "46%", top: "34%" },
  { left: "63%", top: "18%" },
  { left: "42%", top: "66%" },
  { left: "86%", top: "73%" },
];

export default function MapSection() {
  const root = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useReveal(root);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".road",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          stagger: 0.12,
          ease: "power2.inOut",
          scrollTrigger: { trigger: mapRef.current, start: "top 80%", once: true },
        },
      );
      gsap.from(".map-pin", {
        y: -80,
        opacity: 0,
        scale: 0.5,
        duration: 1,
        stagger: 0.25,
        ease: "bounce.out",
        scrollTrigger: { trigger: mapRef.current, start: "top 75%", once: true },
      });
      gsap.from(".map-dot", {
        scale: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(3)",
        scrollTrigger: { trigger: mapRef.current, start: "top 75%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".pin-float").forEach((el, i) => {
        gsap.to(el, { y: -7, duration: 1.8 + i * 0.3, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.4 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const setZ = (z: number) => {
    const nz = Math.min(1.7, Math.max(1, z));
    setZoom(nz);
    gsap.to(".map-svg", { scale: nz, duration: 0.7, ease: "power3.out" });
  };

  const onMove = (e: React.MouseEvent) => {
    const r = mapRef.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(".map-svg", { x: -px * 24, y: -py * 16, duration: 0.9, ease: "power2.out", overwrite: "auto" });
    gsap.to(".map-pins", { x: px * 8, y: py * 6, duration: 0.9, ease: "power2.out", overwrite: "auto" });
  };
  const onLeave = () => {
    gsap.to(".map-svg", { x: 0, y: 0, duration: 1, ease: "power3.out", overwrite: "auto" });
    gsap.to(".map-pins", { x: 0, y: 0, duration: 1, ease: "power3.out", overwrite: "auto" });
  };

  const locate = () => {
    setZ(1);
    gsap.fromTo(".locate-ring", { scale: 0.4, opacity: 0.9 }, { scale: 3.5, opacity: 0, duration: 1.2, ease: "power2.out" });
  };

  return (
    <section ref={root} className="mx-auto mt-5 max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-br from-white/70 via-[#eef4fc] to-[#e9f0fb] p-4 shadow-[0_20px_60px_-30px_rgba(15,40,100,0.3)] sm:p-5">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.7fr)]">
          <div data-reveal className="px-3 py-2 lg:px-8">
            <h2 className="font-display text-[26px] font-semibold leading-[1.2] tracking-tight text-navy">
              Explore Properties
              <br />
              Around You
            </h2>
            <p className="mt-3 max-w-[230px] text-[12px] leading-[1.6] text-slate-500">
              Find the perfect location that fits your lifestyle and needs.
            </p>
            <Button className="mt-5 px-5 py-2.5 text-[12.5px]" icon={<ChevronRight className="h-4 w-4" />}>
              Explore on Map
            </Button>
          </div>

          <div
            ref={mapRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="relative h-[320px] overflow-hidden rounded-2xl border border-slate-200/80 bg-[#e8ecf1] shadow-inner sm:h-[360px]"
          >
            {/* Map drawing */}
            <svg
              className="map-svg absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)]"
              viewBox="0 0 1000 340"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="1000" height="340" fill="#e9edf1" />
              {/* parks */}
              <path d="M520 0h120l30 70H540z" fill="#e0ebe3" />
              <path d="M760 220l110-20 40 80-120 40z" fill="#e0ebe3" />
              <path d="M300 250l90-10 20 60-100 10z" fill="#e0ebe3" />
              {/* water */}
              <path d="M0 0h110c20 40-10 90-45 120C40 140 15 150 0 150z" fill="#cfe2f3" />
              <path d="M0 175c60-8 110 25 150 70 40 45 70 70 85 95H0z" fill="#cfe2f3" />
              <path d="M150 340c10-30 40-50 70-70 40-25 80-30 120-50l30 120z" fill="#d6e6f5" />

              {/* blocks grid */}
              <g stroke="#f7f9fb" strokeWidth="3" opacity=".9" transform="rotate(-8 500 170)">
                {Array.from({ length: 16 }).map((_, i) => (
                  <line key={`v${i}`} x1={i * 70 - 40} y1="-60" x2={i * 70 - 40} y2="420" />
                ))}
                {Array.from({ length: 7 }).map((_, i) => (
                  <line key={`h${i}`} x1="-60" y1={i * 60 - 20} x2="1060" y2={i * 60 - 20} />
                ))}
              </g>

              {/* main roads */}
              <g fill="none" stroke="#ffffff" strokeLinecap="round">
                <path className="road" pathLength={1} strokeDasharray="1" strokeWidth="9" d="M230 340C300 250 380 190 470 150S650 80 760 0" />
                <path className="road" pathLength={1} strokeDasharray="1" strokeWidth="7" d="M120 90C260 120 360 110 480 120S760 160 1000 120" />
                <path className="road" pathLength={1} strokeDasharray="1" strokeWidth="6" d="M560 340C590 260 640 220 720 200S900 170 1000 190" />
                <path className="road" pathLength={1} strokeDasharray="1" strokeWidth="5" d="M380 0C390 90 420 170 470 230S560 300 600 340" />
                <path className="road" pathLength={1} strokeDasharray="1" strokeWidth="5" d="M820 340C840 280 900 250 1000 250" />
              </g>
              <g fill="none" stroke="#f1c9a0" strokeWidth="2.5" opacity=".7" strokeLinecap="round">
                <path className="road" pathLength={1} strokeDasharray="1" d="M230 340C300 250 380 190 470 150S650 80 760 0" strokeWidth="2" />
              </g>

              {/* labels */}
              <g fill="#9aa5b4" fontSize="12" fontWeight="500" letterSpacing="2.4" fontFamily="Inter, sans-serif">
                <text x="228" y="190">WESTFIELD</text>
                <text x="565" y="40">RIVERDALE</text>
                <text x="500" y="205">DOWNTOWN</text>
                <text x="160" y="300" fill="#8fa9c4" fontSize="10">Hudson</text>
              </g>
            </svg>

            {/* dots */}
            <div className="map-pins pointer-events-none absolute inset-0">
              {dots.map((d, i) => (
                <span key={i} className="map-dot absolute" style={{ left: d.left, top: d.top }}>
                  <span className="ping-soft absolute -inset-0 rounded-full bg-brand/60" style={{ animationDelay: `${i * 0.4}s` }} />
                  <span className="relative block h-2.5 w-2.5 rounded-full border-2 border-white bg-brand shadow" />
                </span>
              ))}

              {/* price pins */}
              {pins.map((p) => (
                <div key={p.price} className="map-pin pointer-events-auto absolute -translate-x-1/2" style={{ left: p.left, top: p.top }}>
                  <div className="pin-float">
                    <div className="group relative w-[78px] origin-bottom cursor-pointer rounded-xl bg-white p-1 shadow-[0_14px_26px_-8px_rgba(15,40,100,0.5)] transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:scale-[1.18]">
                      <div className="h-[48px] overflow-hidden rounded-lg">
                        <img src={p.img} alt={p.price} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-125" />
                      </div>
                      <div className="py-1 text-center text-[11.5px] font-semibold text-navy transition-colors group-hover:text-brand">
                        {p.price}
                      </div>
                      <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* controls */}
            <div className="absolute bottom-4 right-4 flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              <button onClick={() => setZ(zoom + 0.25)} aria-label="Zoom in" className="grid h-9 w-9 cursor-pointer place-items-center text-slate-600 transition-colors hover:bg-brand hover:text-white active:scale-90">
                <Plus className="h-4 w-4" />
              </button>
              <button onClick={() => setZ(zoom - 0.25)} aria-label="Zoom out" className="grid h-9 w-9 cursor-pointer place-items-center border-t border-slate-100 text-slate-600 transition-colors hover:bg-brand hover:text-white active:scale-90">
                <Minus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={locate}
              aria-label="Locate me"
              className="absolute bottom-[100px] right-4 grid h-9 w-9 cursor-pointer place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-lg transition-colors hover:bg-brand hover:text-white active:scale-90 sm:bottom-[104px]"
            >
              <span className="locate-ring pointer-events-none absolute inset-0 rounded-full border-2 border-brand opacity-0" />
              <LocateFixed className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
