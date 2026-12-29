import { useLayoutEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gsap } from "../lib/gsap";

const Zillow = () => (
  <div className="flex items-center gap-1.5 text-[#1a5fe0]">
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M3 4h14.5l-8 7.5H20l-.2 1.2L21 20H6.5l8-7.5H4z" opacity=".95" />
    </svg>
    <span className="font-display text-[19px] font-bold tracking-tight">Zillow</span>
  </div>
);

const Realtor = () => (
  <div className="flex items-center gap-1.5 text-[#111]">
    <span className="grid h-[22px] w-[22px] place-items-center rounded-[3px] bg-[#111] font-display text-[15px] font-bold leading-none text-white">
      R
    </span>
    <span className="text-[12.5px] font-semibold tracking-wide">REALTOR<sup className="text-[8px]">®</sup></span>
  </div>
);

const Redfin = () => (
  <span className="font-display text-[22px] font-extrabold tracking-tight text-[#d1242a]">REDFIN</span>
);

const Compass = () => (
  <span className="font-display text-[19px] font-medium tracking-[0.18em] text-[#111]">COMPASS</span>
);

const Century = () => (
  <span className="font-display text-[18px] font-bold tracking-wide text-[#222]">CENTURY 21</span>
);

const Coldwell = () => (
  <div className="flex items-center gap-1.5">
    <span className="grid h-6 w-6 place-items-center rounded-[3px] bg-[#0f2a6b] text-[9px] font-bold text-white">CB</span>
    <span className="text-[8.5px] font-bold leading-[1.1] tracking-wide text-[#0f2a6b]">
      COLDWELL
      <br />
      BANKER
    </span>
  </div>
);

const logos = [Zillow, Realtor, Redfin, Compass, Century, Coldwell];

export default function Brands() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      tween.current = gsap.to(track.current, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
      tween.current.totalTime(320);
      gsap.from(root.current, {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: 1.6,
      });
      gsap.from(".brand-logo", { y: 16, opacity: 0, stagger: 0.07, duration: 0.8, delay: 2.0, ease: "power3.out" });
    }, root);
    return () => ctx.revert();
  }, []);

  const shift = (d: number) => {
    const t = tween.current;
    if (!t) return;
    gsap.to(t, { totalTime: t.totalTime() + d * 5, duration: 0.9, ease: "power3.out", overwrite: "auto" });
  };
  const slow = (s: number) => tween.current && gsap.to(tween.current, { timeScale: s, duration: 0.6 });

  return (
    <div className="relative z-20 mx-auto -mt-[72px] max-w-[1400px] px-3 sm:px-5">
      <div
        ref={root}
        className="flex items-center gap-4 rounded-2xl border border-white/80 bg-white/90 px-5 py-3.5 shadow-[0_20px_50px_-20px_rgba(15,40,100,0.35)] backdrop-blur-xl lg:px-8"
      >
        <div className="hidden shrink-0 text-[12px] font-medium text-slate-700 sm:block">Trusted by Leading Brands</div>

        <div
          className="min-w-0 flex-1 overflow-hidden"
          onMouseEnter={() => slow(0.15)}
          onMouseLeave={() => slow(1)}
          style={{
            maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <div ref={track} className="flex w-max items-center">
            {[0, 1, 2, 3].map((g) => (
              <div key={g} className="flex items-center">
                {logos.map((L, i) => (
                  <div
                    key={i}
                    className="brand-logo cursor-pointer px-8 opacity-90 grayscale-[0.2] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:opacity-100 hover:grayscale-0 lg:px-11"
                  >
                    <L />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {[
            { Icon: ChevronLeft, d: -1, l: "Previous" },
            { Icon: ChevronRight, d: 1, l: "Next" },
          ].map(({ Icon, d, l }) => (
            <button
              key={l}
              aria-label={l}
              onClick={() => shift(d)}
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:scale-110 hover:border-brand hover:bg-brand hover:text-white active:scale-95"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
