import Link from "next/link";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { visiblePracticeGroups } from "@/data/practice-areas";
import { toSlug } from "@/lib/slug";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-[14px] text-white/70">
      <div className="container grid gap-12 py-16 md:grid-cols-12">
        {/* Firm */}
        <div className="md:col-span-4">
          <Link href="/" className="flex items-center gap-3 text-white">
            <Image src="/chevalier_mark_white.png" alt="" width={44} height={40} className="h-9 w-auto" />
            <span className="font-brand text-lg tracking-[0.06em]">
              Chevalier Law <span className="text-brand-gold">LLC</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed">
            A Singapore boutique law firm advising on corporate, capital markets, commercial
            litigation, international arbitration and corporate real estate.
          </p>
          <a
            href="https://www.linkedin.com/company/chevalierlawllc"
            target="_blank"
            rel="noreferrer"
            aria-label="Chevalier Law LLC on LinkedIn"
            className="mt-6 inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
          >
            <Linkedin size={16} />
          </a>
        </div>

        {/* Firm links */}
        <div className="md:col-span-2">
          <h4 className="eyebrow">The Firm</h4>
          <ul className="mt-5 space-y-3">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/people" className="hover:text-white">People</Link></li>
            <li><Link href="/practice-areas" className="hover:text-white">Practice Areas</Link></li>
            <li><Link href="/insights" className="hover:text-white">Knowledge &amp; Insights</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Practice groups */}
        <div className="md:col-span-3">
          <h4 className="eyebrow">Practice Areas</h4>
          <ul className="mt-5 space-y-3">
            {visiblePracticeGroups.map((g) => (
              <li key={g.title}>
                <Link href={`/practice-areas#${toSlug(g.title)}`} className="hover:text-white">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h4 className="eyebrow">Find Us</h4>
          <address className="mt-5 not-italic leading-relaxed">
            112 Robinson Road #04-02
            <br />
            Singapore 068902
          </address>
          <ul className="mt-4 space-y-1.5">
            <li>T: <a href="tel:+6569808710" className="hover:text-white">+65 6980 8710</a></li>
            <li>F: +65 6980 8906</li>
            <li>E: <a href="mailto:info@chevalierlawllc.com" className="hover:text-white">info@chevalierlawllc.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Chevalier Law LLC. All rights reserved.</p>
          <nav className="flex gap-6" aria-label="Legal">
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
