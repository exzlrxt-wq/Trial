"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { useTheme } from "@/components/theme-provider";

const links: { href: Route; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60">
      <div className="container-lux flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            alt="EXZLR logo"
            src="/Gemini_Generated_Image_ub9jq7ub9jq7ub9j.png"
            width={24}
            height={24}
            className="opacity-90"
            priority
          />
          <span className="font-semibold tracking-wide lowercase">exzlr.com</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm transition-colors hover:text-white",
                pathname === l.href ? "text-white" : "text-neutral-300"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            className="hidden md:inline-flex p-2 rounded-md border border-white/10 hover:bg-white/5"
            onClick={toggle}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-md border border-white/10 hover:bg-white/5"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10">
          <div className="container-lux py-2 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "py-2 text-sm hover:text-white",
                  pathname === l.href ? "text-white" : "text-neutral-300"
                )}
              >
                {l.label}
              </Link>
            ))}
            <button onClick={() => { toggle(); setOpen(false); }} className="py-2 text-left text-sm text-neutral-300 hover:text-white">Toggle theme</button>
          </div>
        </div>
      )}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-brand-gradient to-transparent opacity-60" />
    </header>
  );
}
