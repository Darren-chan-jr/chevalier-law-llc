"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/people", label: "People" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/insights", label: "Knowledge & Insights" },
];

/**
 * Fixed header: transparent over each page's dark hero, then solid navy once
 * the visitor scrolls. Every page starts with a dark hero (components/PageHero.tsx).
 */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  // Stop the page scrolling behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow,height] duration-300 ${
        solid
          ? "bg-brand/95 shadow-[0_1px_0_rgba(177,157,112,0.35)] backdrop-blur"
          : "bg-gradient-to-b from-brand-dark/70 to-transparent"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:px-3 focus:py-2 focus:text-brand"
      >
        Skip to content
      </a>

      <div
        className={`container flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? "h-[72px]" : "h-[88px]"
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Chevalier Law LLC, home">
          <Image src="/chevalier_mark_white.png" alt="" width={46} height={41} priority className="h-9 w-auto sm:h-11" />
          <span className="font-brand text-lg leading-none tracking-[0.06em] sm:text-[22px] xl:text-[25px]">
            Chevalier Law <span className="text-brand-gold">LLC</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative py-2 text-[15px] tracking-[0.03em] transition-colors xl:text-[16.5px] hover:text-brand-gold-light
                after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-brand-gold after:transition-transform after:duration-300
                ${isActive(l.href) ? "text-white after:scale-x-100" : "text-white/85 after:scale-x-0 hover:after:scale-x-100"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-gold px-5 py-3 text-[13.5px] xl:px-6">
            Contact Us
          </Link>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 p-3 lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden bg-brand transition-[max-height] duration-300 ${
          open ? "max-h-[100svh] border-t border-white/10" : "max-h-0"
        }`}
      >
        <nav className="container flex min-h-[calc(100svh-5rem)] flex-col py-6" aria-label="Mobile">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`border-b border-white/10 py-4 font-display text-2xl ${
                isActive(l.href) ? "text-brand-gold" : "text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-gold mt-8">
            Contact Us
          </Link>
          <div className="mt-auto pt-10 text-sm text-white/70">
            <a href="tel:+6569808710" className="block py-1">+65 6980 8710</a>
            <a href="mailto:info@chevalierlawllc.com" className="block py-1">info@chevalierlawllc.com</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
