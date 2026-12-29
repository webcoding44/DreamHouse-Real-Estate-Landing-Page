import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../utils/cn";

type Props = {
  label?: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  className?: string;
};

export default function Select({ label, value, options, onChange, className }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className={cn("relative", open ? "z-30" : "z-0", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between rounded-lg border bg-white px-3.5 text-left transition-all duration-300",
          label ? "py-2.5" : "py-3.5",
          open
            ? "border-brand shadow-[0_0_0_4px_rgba(47,107,242,0.12)]"
            : "border-slate-200 hover:border-brand/50 hover:shadow-[0_6px_16px_-8px_rgba(47,107,242,0.4)]",
        )}
      >
        <span className="block">
          {label && <span className="block text-[11px] font-semibold leading-tight text-navy">{label}</span>}
          <span
            className={cn(
              "block text-[12px] leading-tight",
              label ? "mt-1 text-slate-500" : "font-semibold text-navy",
            )}
          >
            {value}
          </span>
        </span>
        <ChevronDown
          className={cn("h-4 w-4 text-slate-600 transition-transform duration-300", open && "rotate-180 text-brand")}
        />
      </button>

      <div
        className={cn(
          "absolute left-0 right-0 top-full mt-2 origin-top overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-[0_20px_40px_-12px_rgba(15,40,100,0.35)] transition-all duration-250",
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0",
        )}
      >
        {options.map((o) => (
          <button
            type="button"
            key={o}
            onClick={() => {
              onChange(o);
              setOpen(false);
            }}
            className={cn(
              "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-[12.5px] transition-all duration-200 hover:translate-x-0.5 hover:bg-blue-50 hover:text-brand",
              o === value ? "font-semibold text-brand" : "text-slate-600",
            )}
          >
            {o}
            {o === value && <Check className="h-3.5 w-3.5" />}
          </button>
        ))}
      </div>
    </div>
  );
}
