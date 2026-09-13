"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Process", href: "/process" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <aside className="hidden md:flex flex-col justify-between fixed left-0 top-0 h-screen w-56 px-8 py-10 z-40">
        <div>
          <Link href="/" className="font-display text-xl tracking-wide">
            SDA<span className="text-gold">SITES</span>
          </Link>

          <nav className="flex flex-col gap-4 mt-16">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-widest transition-colors duration-300 flex items-center gap-2 ${
                    active ? "text-gold" : "text-gray hover:text-foreground"
                  }`}
                >
                  {active && <span className="w-3 h-px bg-gold" />}
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="text-gray text-[10px] tracking-widest uppercase mb-4">
            Web Design & Development for Modern Brands.
          </p>
          <div className="flex gap-4 text-gray text-sm">
            <a href="#" className="hover:text-gold transition-colors">Ig</a>
            <a href="#" className="hover:text-gold transition-colors">In</a>
            <a href="#" className="hover:text-gold transition-colors">X</a>
          </div>
        </div>
      </aside>

      <header className="md:hidden sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-lg">
          SDA<span className="text-gold">SITES</span>
        </Link>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gold text-2xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg uppercase tracking-widest text-foreground hover:text-gold"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}