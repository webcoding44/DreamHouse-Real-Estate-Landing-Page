import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bath, BedDouble, Car, ChevronRight, Heart, MapPin, Ruler, X } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useReveal } from "../hooks/useReveal";
import { properties, type Property } from "../data";
import Button from "./Button";
import { cn } from "../utils/cn";

function PropertyCard({ p, onOpen }: { p: Property; onOpen: (p: Property) => void }) {
  const card = useRef<HTMLElement>(null);
  const heart = useRef<HTMLButtonElement>(null);
  const burst = useRef<HTMLSpanElement>(null);
  const [liked, setLiked] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const el = card.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, {
      rotateY: px * 9,
      rotateX: -py * 9,
      y: -10,
      transformPerspective: 900,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(el.querySelector(".card-img"), { x: -px * 14, y: -py * 10, duration: 0.6, ease: "power2.out" });
  };
  const onLeave = () => {
    gsap.to(card.current, { rotateX: 0, rotateY: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.6)", overwrite: "auto" });
    gsap.to(card.current?.querySelector(".card-img") ?? null, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
  };

  const like = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    gsap.fromTo(heart.current, { scale: 0.4 }, { scale: 1, duration: 0.8, ease: "elastic.out(1,0.35)" });
    if (next && burst.current) {
      const dots = burst.current.children;
      gsap.fromTo(
        dots,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        {
          x: (i) => Math.cos((i / dots.length) * Math.PI * 2) * 26,
          y: (i) => Math.sin((i / dots.length) * Math.PI * 2) * 26,
          scale: 0,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
        },
      );
    }
  };

  return (
    <article
      ref={card}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => onOpen(p)}
      onKeyDown={(event) => event.key === "Enter" && onOpen(p)}
      role="button"
      tabIndex={0}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white bg-white shadow-[0_14px_40px_-20px_rgba(15,40,100,0.35)] transition-shadow duration-500 will-change-transform hover:shadow-[0_40px_70px_-24px_rgba(15,40,100,0.5)]"
    >
      <div className="relative h-[250px] overflow-hidden sm:h-[270px] xl:h-[250px]">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="card-img h-full w-full scale-[1.12] object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

        {/* heart */}
        <button
          ref={heart}
          onClick={like}
          aria-label="Save"
          className="absolute right-3 top-3 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-white/95 shadow-md transition-colors duration-300 hover:bg-white"
        >
          <span ref={burst} className="pointer-events-none absolute inset-0 grid place-items-center">
            {Array.from({ length: 8 }).map((_, i) => (
              <i key={i} className="absolute h-1.5 w-1.5 rounded-full bg-rose-500 opacity-0" />
            ))}
          </span>
          <Heart className={cn("h-4 w-4 transition-all duration-300", liked ? "fill-rose-500 text-rose-500" : "text-navy")} />
        </button>

        {/* price */}
        <div className="absolute bottom-3 left-3 rounded-lg bg-[#0b1b3f]/85 px-3 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md transition-all duration-500 group-hover:bg-brand group-hover:shadow-[0_10px_20px_-6px_rgba(37,99,235,0.8)]">
          {p.price}
        </div>

        {/* view */}
        <div className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-12 place-items-center rounded-full bg-white text-brand opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-hover:rotate-0 hover:scale-110 -rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      <div className="px-5 pb-5 pt-4">
        <h3 className="font-display text-[17px] font-semibold text-navy transition-colors duration-300 group-hover:text-brand">
          {p.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-slate-500">
          <MapPin className="h-3.5 w-3.5" />
          {p.location}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-[12px] font-medium text-slate-700">
          {[
            { Icon: BedDouble, v: p.beds },
            { Icon: Bath, v: p.baths },
            { Icon: Car, v: p.cars },
            { Icon: Ruler, v: `${p.sqft} sqft` },
          ].map(({ Icon, v }, i) => (
            <span key={i} className="flex items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-0.5" style={{ transitionDelay: `${i * 40}ms` }}>
              <Icon className="h-4 w-4 text-slate-500 transition-colors duration-300 group-hover:text-brand" />
              {v}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Featured() {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(4);
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState<Property | null>(null);
  useReveal(root);

  useEffect(() => {
    const onSearch = (event: Event) => {
      const detail = (event as CustomEvent).detail as { location?: string; count?: string };
      const location = detail.location?.trim() || "";
      setFilter(location);
      setVisible(8);
    };
    window.addEventListener("dreamhouse-search", onSearch);
    return () => window.removeEventListener("dreamhouse-search", onSearch);
  }, []);

  const filtered = filter
    ? properties.filter((p) => `${p.location} ${p.title}`.toLowerCase().includes(filter.toLowerCase()))
    : properties;
  const shown = filtered.slice(0, visible);

  return (
    <section ref={root} id="properties" className="relative mx-auto max-w-[1500px] px-4 pb-24 pt-20 sm:px-6 lg:px-10">
      <div data-reveal className="text-center">
        <h2 className="font-display text-[38px] font-semibold tracking-tight text-navy sm:text-[44px]">Featured Properties</h2>
        <p className="mt-2 text-[14px] text-slate-500">Handpicked luxury homes for you</p>
      </div>

      <div data-stagger className="mt-9 grid gap-5 [perspective:1200px] sm:grid-cols-2 xl:grid-cols-4">
        {shown.map((p) => (
          <PropertyCard key={p.id} p={p} onOpen={setSelected} />
        ))}
      </div>

      {filter && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setFilter("")}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-sm transition-all hover:border-brand hover:text-brand"
          >
            {filtered.length} result{filtered.length === 1 ? "" : "s"} for "{filter}"
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div data-reveal className="mt-10 flex justify-center">
        <Button
          variant="outline"
          className="px-8 py-3"
          icon={<ChevronRight className={`h-4 w-4 transition-transform ${visible >= 8 ? "rotate-90" : ""}`} />}
          onClick={() => setVisible((v) => (v >= 8 ? 4 : 8))}
        >
          {visible >= 8 ? "Show Featured Only" : "View All Properties"}
        </Button>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-navy/55 p-4 backdrop-blur-md"
          onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}
        >
          <div className="relative w-full max-w-[760px] overflow-hidden rounded-[24px] bg-white shadow-[0_40px_100px_-20px_rgba(11,27,63,.65)]">
            <button
              type="button"
              aria-label="Close property details"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-lg transition-transform hover:rotate-90"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="grid md:grid-cols-[1.15fr_1fr]">
              <img src={selected.image} alt={selected.title} className="h-[260px] w-full object-cover md:h-full" />
              <div className="p-7">
                <div className="text-sm font-bold text-brand">{selected.price}</div>
                <h3 className="mt-2 font-display text-3xl font-semibold text-navy">{selected.title}</h3>
                <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin className="h-4 w-4" /> {selected.location}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-600">
                  <span className="rounded-xl bg-slate-50 p-3"><b className="block text-navy">{selected.beds}</b> Bedrooms</span>
                  <span className="rounded-xl bg-slate-50 p-3"><b className="block text-navy">{selected.baths}</b> Bathrooms</span>
                  <span className="rounded-xl bg-slate-50 p-3"><b className="block text-navy">{selected.cars}</b> Cars</span>
                  <span className="rounded-xl bg-slate-50 p-3"><b className="block text-navy">{selected.sqft}</b> Square feet</span>
                </div>
                <Button className="mt-6 w-full" onClick={() => { setSelected(null); document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" }); }}>
                  Schedule a Visit
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
