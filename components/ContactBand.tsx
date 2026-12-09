import Image from "next/image";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export default function ContactBand() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark text-white">
      <Image src="/practice-hero.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
      <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow">Get in Touch</p>
          <h2 className="section-title mt-4 text-white">Speak with our team</h2>
          <p className="mt-6 max-w-xl text-white/75">
            Tell us briefly about your matter and the right lawyer will get back to you.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <a href="tel:+6569808710" className="flex items-center gap-3 text-lg hover:text-brand-gold-light">
            <Phone size={18} className="text-brand-gold" /> +65 6980 8710
          </a>
          <a href="mailto:info@chevalierlawllc.com" className="flex items-center gap-3 text-lg hover:text-brand-gold-light">
            <Mail size={18} className="text-brand-gold" /> info@chevalierlawllc.com
          </a>
          <Link href="/contact" className="btn-gold mt-4 self-start lg:self-end">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
