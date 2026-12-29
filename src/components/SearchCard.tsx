import { useEffect, useRef, useState } from "react";
import { CheckCircle2, MapPin, Search } from "lucide-react";
import { gsap } from "../lib/gsap";
import Select from "./Select";

export default function SearchCard() {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("All Types");
  const [price, setPrice] = useState("Any Price");
  const [attr, setAttr] = useState("Bedrooms");
  const [count, setCount] = useState("Any");
  const [toast, setToast] = useState<string | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const submit = (e: React.MouseEvent) => {
    e.preventDefault();
    // ripple
    const b = btn.current;
    if (b) {
      const r = b.getBoundingClientRect();
      const dot = document.createElement("span");
      dot.className = "pointer-events-none absolute rounded-full bg-white/50";
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      dot.style.width = dot.style.height = "10px";
      dot.style.transform = "translate(-50%,-50%)";
      b.appendChild(dot);
      gsap.to(dot, { scale: 40, opacity: 0, duration: 0.8, ease: "power2.out", onComplete: () => dot.remove() });
    }
    const n = 24 + Math.floor(Math.random() * 180);
    setToast(`${n} properties found${location ? ` in "${location}"` : ""}`);
    window.dispatchEvent(
      new CustomEvent("dreamhouse-search", {
        detail: { location, type, price, attr, count },
      }),
    );
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3200);
    document.querySelector("#properties")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="search-card relative rounded-[24px] border border-white/80 bg-white p-6 shadow-[0_36px_80px_-20px_rgba(15,40,100,0.48)] sm:p-7">
        <h3 className="font-display text-[19px] font-semibold text-navy">Find Your Perfect Property</h3>

        <div className="mt-4 flex flex-col gap-3">
          <label className="sf block cursor-text rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 transition-all duration-300 focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(47,107,242,0.12)] hover:border-brand/50">
            <span className="block text-[11px] font-semibold leading-tight">Location</span>
            <span className="mt-1 flex items-center justify-between gap-2">
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city or neighborhood"
                className="w-full bg-transparent text-[12px] text-navy outline-none placeholder:text-slate-400"
              />
              <MapPin className="h-4 w-4 shrink-0 text-slate-700" />
            </span>
          </label>

          <Select
            className="sf"
            label="Property Type"
            value={type}
            onChange={setType}
            options={["All Types", "Villa", "Apartment", "Estate", "Townhouse", "Penthouse"]}
          />
          <Select
            className="sf"
            label="Price Range"
            value={price}
            onChange={setPrice}
            options={["Any Price", "$500K – $1M", "$1M – $2M", "$2M – $5M", "$5M+"]}
          />

          <div className="sf grid grid-cols-2 gap-3">
            <Select value={attr} onChange={setAttr} options={["Bedrooms", "Bathrooms", "Garage"]} />
            <Select value={count} onChange={setCount} options={["Any", "1+", "2+", "3+", "4+", "5+"]} />
          </div>

          <button
            ref={btn}
            onClick={submit}
            className="sf btn-shine group relative mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#4a86fb] to-[#2563eb] py-3 text-[13px] font-medium text-white shadow-[0_12px_24px_-10px_rgba(37,99,235,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_30px_-10px_rgba(37,99,235,0.95)] active:scale-[0.98]"
          >
            <Search className="relative z-[2] h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            <span className="relative z-[2]">Search Properties</span>
          </button>
        </div>
      </div>

      <div
        className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-xl bg-navy px-5 py-3 text-sm text-white shadow-2xl transition-all duration-500 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
        {toast}
      </div>
    </>
  );
}
