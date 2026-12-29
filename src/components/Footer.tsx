import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/60 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-6 py-8 text-[12.5px] text-slate-500 md:flex-row lg:px-8">
        <Logo />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {["Properties", "Buy", "Sell", "Agents", "About", "Contact"].map((l) => (
            <a key={l} href="#top" className="relative transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:text-brand hover:after:scale-x-100">
              {l}
            </a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} DreamHouse. All rights reserved.</p>
      </div>
    </footer>
  );
}
