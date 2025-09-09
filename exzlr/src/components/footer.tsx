import Link from "next/link";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-lux py-10 flex items-center justify-between">
        <p className="text-xs text-neutral-400">© EXZLR 2025</p>
        <div className="flex items-center gap-3">
          <Link href="https://www.instagram.com/exzlr/?hl=en" className="p-2 rounded-md hover:bg-white/5 transition-colors" aria-label="Instagram">
            <Instagram className="h-4 w-4 text-neutral-300" />
          </Link>
        </div>
      </div>
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-brand-gradient to-transparent opacity-50" />
    </footer>
  );
}
