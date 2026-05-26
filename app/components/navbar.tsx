import { siteConfig } from "@/app/lib/constants";

const navItems = ["About", "Skills", "Projects", "Contact"];

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-lg font-bold tracking-tight text-white">
          {siteConfig.name}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-slate-300 transition hover:text-cyan-300"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
