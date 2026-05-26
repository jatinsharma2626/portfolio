import { siteConfig } from "@/app/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
      © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js.
    </footer>
  );
}
