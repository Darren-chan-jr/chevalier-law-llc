import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactBand from "@/components/ContactBand";

export const metadata = {
  title: "About Us",
  description:
    "Chevalier Law LLC is a Singapore boutique law firm with expertise in corporate, capital markets, commercial litigation, international arbitration and corporate real estate.",
};

const CLIENTS = [
  "Singapore and Hong Kong listed companies",
  "Issue managers",
  "Private equity funds",
  "Multinational companies",
  "Chinese conglomerates",
  "Asset management companies",
  "Developers and construction companies",
  "High net worth individuals",
  "Small and medium enterprises",
];

/*
 * "Our History" and "Awards & Accolades" are hidden until the firm supplies real copy.
 * The previous placeholder text made claims (e.g. directory recognition) that were not verified.
 * Add the real text here and set `show: true`.
 */
const EXTRA_SECTIONS: { id: string; title: string; paragraphs: string[]; show: boolean }[] = [
  { id: "our-history", title: "Our History", paragraphs: [], show: false },
  { id: "awards-and-accolades", title: "Awards & Accolades", paragraphs: [], show: false },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A boutique firm built on experience"
        intro="Commercial, efficient, incisive and client-focused legal solutions."
        image="/about-hero.webp"
        imagePosition="center 70%"
        crumbs={[{ label: "About Us" }]}
      />

      {/* Who we are */}
      <section id="who-we-are" className="section">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Who We Are</p>
            <h2 className="section-title mt-4">Experienced practitioners, personal attention.</h2>
            <span className="gold-rule mt-8" />
          </Reveal>
          <Reveal className="prose-legal lg:col-span-7" delay={120}>
            <p>
              Chevalier Law LLC is a boutique law firm with expertise in corporate, capital
              markets, commercial litigation, international arbitration, and corporate real
              estate. Its lawyers have worked at major international and local law firms and large
              SGX-ST listed companies and pride themselves on delivering commercial, efficient,
              incisive and client-focused solutions.
            </p>
            <p>
              Our practice areas include mergers &amp; acquisitions, capital markets, commercial
              litigation, international arbitration, private equity, transactions with PRC
              elements, corporate real estate and corporate secretarial services.
            </p>
            <Link href="/practice-areas" className="link-arrow group mt-8">
              Explore our practice areas
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Who we act for */}
      <section className="bg-brand py-20 text-white sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Our Clients</p>
            <h2 className="section-title mt-4 text-white">Who we act for</h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={120}>
            <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {CLIENTS.map((c) => (
                <li key={c} className="flex items-center gap-3 bg-brand px-5 py-5 text-[15px] text-white/85">
                  <span className="h-px w-4 shrink-0 bg-brand-gold" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* International association */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden">
            <Image src="/china_practice.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">International Reach</p>
            <h2 className="section-title mt-4">In association with Curtis</h2>
            <span className="gold-rule mt-8" />
            <div className="prose-legal mt-8">
              <p>
                We are in an association with Curtis, Mallet-Prevost, Colt &amp; Mosle LLP, a
                full-service international law firm headquartered in New York, with offices across
                the United States, Europe, Latin America, the Middle East and Asia.
              </p>
              <p>
                Our in-depth local knowledge and experience, together with Curtis&rsquo;
                international reach and expertise, allows us to be effective and deliver
                value-added services on cross-border transactions and disputes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {EXTRA_SECTIONS.filter((s) => s.show).map((s) => (
        <section key={s.id} id={s.id} className="section border-t border-slate-200">
          <div className="container grid gap-12 lg:grid-cols-12">
            <h2 className="section-title lg:col-span-5">{s.title}</h2>
            <div className="prose-legal lg:col-span-7">
              {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>
      ))}

      <ContactBand />
    </>
  );
}
