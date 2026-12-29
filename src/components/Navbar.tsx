import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, Heart, Menu, X } from "lucide-react";
import { gsap } from "../lib/gsap";
import Logo from "./Logo";
import Button from "./Button";
import { cn } from "../utils/cn";

type NavItem = { label: string; target: string; sub?: string[] };

const items: NavItem[] = [
  { label: "Home", target: "#top" },
  { label: "Properties", target: "#properties", sub: ["All Listings", "Luxury Villas", "Apartments", "Estates"] },
  { label: "Buy", target: "#properties", sub: ["Homes for Sale", "New Developments", "Open Houses"] },
  { label: "Sell", target: "#why", sub: ["List Your Home", "Home Valuation", "Selling Guide"] },
  { label: "Agents", target: "#why" },
  { label: "About", target: "#why" },
  { label: "Contact", target: "#cta" },
];

export default function Navbar() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [liked, setLiked] = useState(true);
  const heartRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(root.current, { y: -110, opacity: 0, duration: 1.1, ease: "power4.out", delay: 0.1 });
      gsap.from(".nav-item", {
        y: -14,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        delay: 0.5,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (it: NavItem) => {
    setActive(it.label);
    setMobile(false);
    document.querySelector(it.target)?.scrollIntoView({ behavior: "smooth" });
  };

  const pop = () => {
    setLiked((v) => !v);
    gsap.fromTo(heartRef.current, { scale: 0.5 }, { scale: 1, duration: 0.8, ease: "elastic.out(1,0.4)" });
  };

  return (
    <header
      ref={root}
      className={cn(
        "fixed inset-x-3 top-3 z-50 mx-auto max-w-[1400px] rounded-2xl border border-white/70 bg-white/90 backdrop-blur-xl transition-all duration-500 sm:inset-x-5 sm:top-4",
        scrolled
          ? "shadow-[0_18px_50px_-18px_rgba(15,40,100,0.35)]"
          : "shadow-[0_10px_40px_-18px_rgba(15,40,100,0.25)]",
      )}
    >
      <div className={cn("flex items-center justify-between px-5 transition-all duration-500 lg:px-10", scrolled ? "py-2.5" : "py-3.5")}>
        <div className="nav-item">
          <Logo />
        </div>

        <nav className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {items.map((it) => (
            <div key={it.label} className="nav-item group/item relative">
              <button
                onClick={() => go(it)}
                className={cn(
                  "relative flex cursor-pointer items-center gap-1 px-3 py-2 text-[13px] font-medium transition-colors duration-300",
                  active === it.label ? "text-brand" : "text-slate-700 hover:text-brand",
                )}
              >
                {it.label}
                {it.sub && (
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover/item:rotate-180" />
                )}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-3 right-3 h-[2px] origin-left rounded-full bg-brand transition-transform duration-300",
                    active === it.label ? "scale-x-100" : "scale-x-0 group-hover/item:scale-x-100",
                  )}
                />
              </button>
              {it.sub && (
                <div className="pointer-events-none absolute left-0 top-full z-50 w-48 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover/item:pointer-events-auto group-hover/item:translate-y-0 group-hover/item:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-[0_20px_40px_-12px_rgba(15,40,100,0.3)]">
                    {it.sub.map((s) => (
                      <button
                        key={s}
                        onClick={() => go(it)}
                        className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[13px] text-slate-600 transition-all duration-200 hover:translate-x-1 hover:bg-blue-50 hover:text-brand"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="nav-item flex items-center gap-3 sm:gap-4">
          <button
            ref={heartRef}
            onClick={pop}
            aria-label="Favorites"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-blue-50 text-brand transition-colors duration-300 hover:bg-blue-100"
          >
            <Heart className={cn("h-4 w-4 transition-all", liked ? "fill-brand" : "fill-transparent")} />
          </button>
          <Button className="hidden px-6 py-3 sm:inline-flex" onClick={() => document.querySelector("#properties")?.scrollIntoView({ behavior: "smooth" })}>
            Find Property
          </Button>
          <button
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-navy lg:hidden"
            onClick={() => setMobile((v) => !v)}
            aria-label="Menu"
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "grid overflow-hidden transition-all duration-500 lg:hidden",
          mobile ? "grid-rows-[1fr] border-t border-slate-100" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <div className="flex flex-col p-3">
            {items.map((it) => (
              <button
                key={it.label}
                onClick={() => go(it)}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  active === it.label ? "bg-blue-50 text-brand" : "text-slate-700 hover:bg-slate-50",
                )}
              >
                {it.label}
              </button>
            ))}
            <Button className="mt-2 sm:hidden" onClick={() => document.querySelector("#properties")?.scrollIntoView({ behavior: "smooth" })}>Find Property</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
