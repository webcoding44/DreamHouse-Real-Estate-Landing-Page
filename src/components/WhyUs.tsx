import { useRef } from "react";
import { ClipboardCheck, Handshake, Headset, TrendingUp } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useReveal } from "../hooks/useReveal";

const features = [
  { Icon: Handshake, title: "Trusted Experts", desc: "Experienced professionals you can rely on" },
  { Icon: ClipboardCheck, title: "Verified Listings", desc: "All properties are carefully verified" },
  { Icon: TrendingUp, title: "Best Investment", desc: "Smart choices for a better tomorrow" },
  { Icon: Headset, title: "24/7 Support", desc: "We're here for you, anytime" },
];

function FeatureCard({ Icon, title, desc }: (typeof features)[number]) {
  const el = useRef<HTMLDivElement>(null);
  const icon = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const r = el.current!.getBoundingClientRect();
    el.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el.current, { rotateY: px * 10, rotateX: -py * 10, transformPerspective: 800, duration: 0.5, overwrite: "auto" });
  };
  const enter = () => {
    gsap.fromTo(icon.current, { rotate: 0, scale: 1 }, { rotate: 360, scale: 1.12, duration: 0.8, ease: "back.out(1.6)" });
  };
  const leave = () => {
    gsap.to(el.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1,0.6)", overwrite: "auto" });
    gsap.to(icon.current, { scale: 1, duration: 0.4 });
  };

  return (
    <div
      ref={el}
      onMouseMove={move}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white bg-white px-5 py-7 text-center shadow-[0_12px_30px_-18px_rgba(15,40,100,0.3)] transition-[box-shadow,translate] duration-500 hover:-translate-y-2 hover:shadow-[0_30px_50px_-20px_rgba(37,99,235,0.45)]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(47,107,242,0.14), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid h-[52px] w-[52px] place-items-center">
        <span className="absolute inset-0 rounded-full bg-brand/30 opacity-0 group-hover:ping-soft" />
        <div
          ref={icon}
          className="relative grid h-full w-full place-items-center rounded-full bg-gradient-to-b from-[#4a86fb] to-[#2563eb] text-white shadow-[0_10px_20px_-6px_rgba(37,99,235,0.7)]"
        >
          <Icon className="h-[22px] w-[22px]" />
        </div>
      </div>
      <h4 className="relative mt-4 font-display text-[15px] font-semibold text-navy">{title}</h4>
      <p className="relative mx-auto mt-1.5 max-w-[150px] text-[11.5px] leading-[1.5] text-slate-500">{desc}</p>
      <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-brand transition-all duration-500 group-hover:w-2/3" />
    </div>
  );
}

export default function WhyUs() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} id="why" className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-br from-white/70 via-[#eef4fc] to-[#e6eefb] p-6 shadow-[0_20px_60px_-30px_rgba(15,40,100,0.3)] sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.2fr)]">
          <div data-reveal>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand">Why Choose Us</div>
            <h2 className="mt-3 font-display text-[30px] font-semibold leading-[1.15] tracking-tight text-navy">
              Built on Trust,
              <br />
              Driven by Excellence
            </h2>
            <p className="mt-3 max-w-[300px] text-[12px] leading-[1.65] text-slate-500">
              We provide exceptional real estate services with integrity, expertise, and a commitment to your dreams.
            </p>
          </div>

          <div data-stagger className="grid grid-cols-2 gap-4 [perspective:1000px] lg:grid-cols-4">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
