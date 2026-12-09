import { Clock, Mail, MapPin, Phone, Printer } from "lucide-react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = {
  title: "Contact Us",
  description: "Phone, email, address, opening hours and directions to Chevalier Law LLC, 112 Robinson Road, Singapore.",
};

const BUSES =
  "10, 10e, 97, 97e, 106, 133, 196, 196e, 513, 651, 652, 653, 654, 655, 657, 660, 660M, 661, 663, 665, 666, 667, 668, 670, 671, 672, 674, 680E, 888E, 951E, 982E";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s talk about your matter"
        intro="Reach us by phone or email, or send an enquiry and the right lawyer will get back to you."
        image="/contact/hero.webp"
        size="sm"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section pt-16">
        <div className="container grid gap-16 lg:grid-cols-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <p className="eyebrow">Our Office</p>
            <h2 className="mt-3 text-4xl">Chevalier Law LLC</h2>
            <span className="gold-rule mt-5" />

            <dl className="mt-10 space-y-7">
              <Item icon={<MapPin size={18} />} label="Address">
                112 Robinson Road #04-02
                <br />
                Singapore 068902
              </Item>
              <Item icon={<Phone size={18} />} label="Telephone">
                <a href="tel:+6569808710" className="hover:text-brand-gold">+65 6980 8710</a>
              </Item>
              <Item icon={<Printer size={18} />} label="Fax">+65 6980 8906</Item>
              <Item icon={<Mail size={18} />} label="Email">
                <a href="mailto:info@chevalierlawllc.com" className="hover:text-brand-gold">info@chevalierlawllc.com</a>
              </Item>
              <Item icon={<Clock size={18} />} label="Opening Hours">
                Monday – Friday, 9:00am – 6:00pm
              </Item>
            </dl>
          </div>

          {/* Form */}
          <div className="border border-slate-200 p-8 sm:p-10 lg:col-span-7">
            <p className="eyebrow">Send an Enquiry</p>
            <h2 className="mt-3 text-4xl">How can we help?</h2>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map + getting here */}
      <section className="grid bg-brand-ivory lg:grid-cols-2">
        <div className="relative min-h-[360px] lg:min-h-[520px]">
          <iframe
            title="Map showing 112 Robinson Road, Singapore 068902"
            src="https://www.google.com/maps?q=112+Robinson+Road,+Singapore+068902&output=embed"
            className="absolute inset-0 h-full w-full grayscale-[60%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="px-5 py-16 sm:px-12 lg:py-20">
          <p className="eyebrow">Getting Here</p>
          <h2 className="mt-3 text-4xl">Directions</h2>
          <span className="gold-rule mt-5" />
          <dl className="mt-10 space-y-6 text-[15px] leading-relaxed">
            <div>
              <dt className="font-semibold text-brand">By train</dt>
              <dd className="mt-1 text-slate-600">
                Tanjong Pagar MRT (Exit A), Telok Ayer MRT (Exit F) or Shenton Way MRT (Exit 6).
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-brand">By car</dt>
              <dd className="mt-1 text-slate-600">Parking is available at Oxley Tower, Robinson Centre or SBF Center.</dd>
            </div>
            <div>
              <dt className="font-semibold text-brand">By taxi</dt>
              <dd className="mt-1 text-slate-600">The nearest taxi stand is E15, along Robinson Road.</dd>
            </div>
            <div>
              <dt className="font-semibold text-brand">By bus</dt>
              <dd className="mt-1 text-slate-600">
                Nearest stop: 80 Robinson Road.
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm text-brand underline decoration-brand-gold underline-offset-4">
                    Show bus services
                  </summary>
                  <p className="mt-2 text-sm">{BUSES}</p>
                </details>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

function Item({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-5">
      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-brand-gold/50 text-brand-gold">
        {icon}
      </span>
      <div>
        <dt className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</dt>
        <dd className="mt-1 text-[16px] leading-relaxed text-brand">{children}</dd>
      </div>
    </div>
  );
}
