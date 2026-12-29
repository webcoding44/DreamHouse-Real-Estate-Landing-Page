export default function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      <svg
        viewBox="0 0 40 40"
        className="h-9 w-9 text-brand transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 35V17L20 5l13 12v18H7z" />
        <path
          d="M16 35v-10h8v10"
          className="origin-bottom transition-transform duration-500 group-hover:[transform:scaleY(1.12)]"
        />
      </svg>
      <div className="leading-none">
        <div className="font-display text-[22px] font-bold tracking-tight text-navy">DreamHouse</div>
        <div className="mt-1 text-[9.5px] font-medium text-slate-600">Find Your Perfect Place</div>
      </div>
    </a>
  );
}
