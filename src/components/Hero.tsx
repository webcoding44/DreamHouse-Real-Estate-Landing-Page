import { useLayoutEffect, useRef } from "react";
import { Calendar, ChevronRight, Sparkles } from "lucide-react";
import { gsap } from "../lib/gsap";
import Button from "./Button";
import SearchCard from "./SearchCard";

const HERO_IMG =
  "https://images.pexels.com/photos/31817160/pexels-photo-31817160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-img", { scale: 1.3, duration: 2.6, ease: "power3.out" }, 0)
        .from(".hero-veil", { opacity: 0, duration: 1.6 }, 0)
        .from(".hero-line > span", { yPercent: 115, rotate: 3, duration: 1.2, stagger: 0.14 }, 0.35)
        .from(".hero-p", { y: 30, opacity: 0, duration: 1 }, 0.95)
        .from(".hero-btn", { y: 30, opacity: 0, duration: 0.9, stagger: 0.12 }, 1.1)
        .from(".search-card", { x: 120, opacity: 0, scale: 0.94, duration: 1.3, ease: "expo.out" }, 0.6)
        .from(".search-card .sf", { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 }, 1.0)
        .from(".hero-chip", { y: 40, opacity: 0, scale: 0.8, duration: 1, ease: "back.out(1.7)" }, 1.8);

      // Parallax on scroll
      gsap.to(".hero-img-wrap", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-copy", {
        y: -60,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
      });

      // Mouse parallax on the photo
      const xTo = gsap.quickTo(".hero-img", "x", { duration: 1.4, ease: "power3.out" });
      const yTo = gsap.quickTo(".hero-img", "y", { duration: 1.4, ease: "power3.out" });
      const onMove = (e: MouseEvent) => {
        xTo((e.clientX / window.innerWidth - 0.5) * -26);
        yTo((e.clientY / window.innerHeight - 0.5) * -18);
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative min-h-[940px] overflow-hidden pb-32 lg:min-h-[920px]">
      {/* background */}
      <div className="hero-img-wrap absolute inset-x-0 -top-10 bottom-0">
        <img
          src={HERO_IMG}
          alt="Luxury villa with infinity pool"
          className="hero-img h-full w-full scale-110 object-cover object-[60%_center]"
        />
      </div>
      <div className="hero-veil absolute inset-0 bg-gradient-to-r from-white/75 via-white/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-sky-100/40 via-transparent to-[#f4f8fe]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f4f8fe] via-[#f4f8fe]/60 to-transparent" />

      <div className="relative mx-auto grid max-w-[1500px] items-start gap-12 px-5 pt-40 sm:px-8 lg:grid-cols-[1.35fr_0.82fr] lg:pt-[210px] lg:px-16">
        <div className="hero-copy">
          <h1 className="font-display text-[clamp(58px,8.2vw,112px)] font-extrabold leading-[0.94] tracking-[-0.045em] text-[#0a1735]">
            {["Find Your", "Dream Home", "Today"].map((l) => (
              <span key={l} className="hero-line block overflow-hidden pb-[0.06em]">
                <span className="block origin-left">{l}</span>
              </span>
            ))}
          </h1>
          <p className="hero-p mt-6 max-w-[400px] text-[15.5px] leading-[1.6] text-slate-700">
            Premium real estate solutions helping families discover luxury homes, apartments, and investment
            opportunities.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <div className="hero-btn">
              <Button
                className="px-6 py-3.5"
                icon={<ChevronRight className="h-4 w-4" />}
                onClick={() => document.querySelector("#properties")?.scrollIntoView({ behavior: "smooth" })}
              >
                Browse Properties
              </Button>
            </div>
            <div className="hero-btn">
              <Button
                variant="white"
                className="px-6 py-3.5"
                icon={<Calendar className="h-4 w-4" />}
                onClick={() => document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })}
              >
                Schedule Visit
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:mt-14 lg:justify-self-end lg:w-full lg:max-w-[440px]">
          <SearchCard />
        </div>
      </div>

      {/* floating chip */}
      <div className="hero-chip absolute bottom-40 left-[44%] hidden xl:block">
        <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/70 bg-white/75 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(15,40,100,0.45)] backdrop-blur-md">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-[#4a86fb] to-[#2563eb] text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <div className="text-[12.5px] font-semibold text-navy">New Listing · Malibu</div>
            <div className="text-[11px] text-slate-500">Just added 2 hours ago</div>
          </div>
        </div>
      </div>
    </section>
  );
}
