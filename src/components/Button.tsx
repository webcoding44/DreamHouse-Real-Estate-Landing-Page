import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { useMagnetic } from "../hooks/useMagnetic";

type Props = {
  variant?: "primary" | "white" | "outline";
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  magnetic?: number;
  type?: "button" | "submit";
};

const variants = {
  primary:
    "bg-gradient-to-b from-[#4a86fb] to-[#2563eb] text-white shadow-[0_10px_22px_-8px_rgba(37,99,235,0.75)] hover:shadow-[0_16px_30px_-8px_rgba(37,99,235,0.9)]",
  white:
    "bg-white text-brand border border-blue-100 shadow-[0_6px_18px_-8px_rgba(30,64,175,0.35)] hover:shadow-[0_14px_26px_-10px_rgba(30,64,175,0.5)] hover:border-brand/40",
  outline:
    "bg-white/80 text-navy border border-slate-200 shadow-[0_6px_18px_-10px_rgba(15,23,42,0.25)] hover:bg-brand hover:text-white hover:border-brand hover:shadow-[0_14px_26px_-10px_rgba(37,99,235,0.7)]",
};

export default function Button({
  variant = "primary",
  children,
  icon,
  className,
  onClick,
  magnetic = 0.25,
  type = "button",
}: Props) {
  const ref = useMagnetic<HTMLButtonElement>(magnetic);
  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      className={cn(
        "btn-shine group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-[13.5px] font-medium transition-[box-shadow,background-color,color,border-color] duration-300 active:scale-[0.97]",
        variants[variant],
        className,
      )}
    >
      <span className="relative z-[2]">{children}</span>
      {icon && (
        <span className="relative z-[2] transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
}
