import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import ContactBand from "@/components/ContactBand";
import Reveal from "@/components/Reveal";
import PostCard from "@/components/PostCard";
import PersonTile from "@/components/PeopleTile";
import { visiblePracticeGroups } from "@/data/practice-areas";
import { people } from "@/data/people";
import { publishedPosts } from "@/data/insights";
import { toSlug } from "@/lib/slug";

/* Practice groups featured on the homepage, with the image used for each card */
const FEATURED_GROUPS: { title: string; image: string; blurb: string }[] = [
  {
    title: "Corporate and Financial Services",
    image: "/capital_markets.jpg",
    blurb: "Capital markets, M&A, private equity, banking, corporate real estate and company secretarial.",
  },
  {
    title: "Litigation & Dispute Resolution",
    image: "/arbitration_and_commercial_litigation.jpg",
    blurb: "Commercial litigation and arbitration, construction disputes, and shipping and trade.",
  },
  {
    title: "International Practices",
    image: "/china_practice.jpg",
    blurb: "Cross-border work with PRC elements and international arbitration.",
  },
  {
    title: "Specialised Practices",
    image: "/private_client.jpeg",
    blurb: "Wills, probate, estate planning and family law.",
  },
];

/* The firm's own three principles (moved from the old "Why Choose Us" cards) */
const PRINCIPLES = [
  {
    title: "Deep Expertise",
    text: "Our lawyers have practised at major international and local law firms and at large SGX-ST listed companies, and bring that depth to every matter.",
  },
  {
    title: "Personalised Service",
    text: "Each client has unique needs. We offer personal attention and solutions tailored to your specific requirements.",
  },
  {
    title: "Integrity and Ethics",
    text: "We uphold high standards of integrity and ethics at every step of every engagement.",
  },
];

export default function HomePage() {
  const leadership = people.filter((p) => /director/i.test(p.title) && !/associate/i.test(p.title)).slice(0, 4);
  const latest = [...publishedPosts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-brand text-white h-[92svh] max-h-[900px]">
        <Image
          src="/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark/95 via-brand/75 to-brand/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-brand-dark/70 to-transparent" />

        <div className="container pt-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Chevalier Law LLC · Singapore</p>
            <h1 className="mt-5 text-[46px] leading-[1.02] text-white sm:text-7xl lg:text-[84px]">
              Your Trusted <br className="hidden sm:block" />
              <em className="font-display italic text-brand-gold-light">Legal Adviser</em>
            </h1>
            <span className="gold-rule mt-8" />
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              We are a law firm committed to helping our clients achieve their desired outcomes,
              across corporate, capital markets, disputes and private client matters.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/practice-areas" className="btn-gold">
                Our Expertise
              </Link>
              <Link href="/contact" className="btn-outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <a
          href="#firm"
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-white/60 transition-colors hover:text-white sm:block"
        >
          <ChevronDown className="animate-bounce" />
        </a>
      </section>

      {/* ───────── WHO WE ARE ───────── */}
      <section id="firm" className="section bg-white">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Who We Are</p>
            <h2 className="section-title mt-4">
              Commercial, efficient, incisive and client-focused.
            </h2>
            <span className="gold-rule mt-8" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <div className="prose-legal">
              <p>
                Chevalier Law LLC is a boutique law firm with expertise in corporate, capital
                markets, commercial litigation, international arbitration and corporate real
                estate. Our lawyers have worked at major international and local law firms and
                large SGX-ST listed companies.
              </p>
              <p>
                We act for Singapore and Hong Kong listed companies, issue managers, private
                equity funds, multinational companies, Chinese conglomerates, asset management
                companies, developers, construction companies, high net worth individuals, and
                small and medium enterprises.
              </p>
            </div>
            <Link href="/about" className="link-arrow group mt-8">
              More about the firm
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Principles */}
        <div className="container mt-20">
          <div className="grid border-t border-slate-200 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 100}
                className="border-b border-slate-200 py-10 md:border-b-0 md:border-l md:px-10 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-display text-lg text-brand-gold">0{i + 1}</span>
                <h3 className="mt-3 text-[28px]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PRACTICE AREAS ───────── */}
      <section className="section bg-brand text-white">
        <div className="container">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Our Expertise</p>
              <h2 className="section-title mt-4 text-white">Practice Areas</h2>
            </div>
            <Link href="/practice-areas" className="link-arrow group text-white hover:text-brand-gold">
              View all practice areas
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_GROUPS.map((fg, i) => {
              const group = visiblePracticeGroups.find((g) => g.title === fg.title);
              return (
                <Reveal key={fg.title} delay={i * 80} className="bg-brand">
                  <Link href={`/practice-areas#${toSlug(fg.title)}`} className="group block h-full">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={fg.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover opacity-70 grayscale-[40%] transition duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand to-transparent" />
                    </div>
                    <div className="p-7 pt-2">
                      <h3 className="text-[26px] leading-tight text-white">{fg.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/65">{fg.blurb}</p>
                      {group && (
                        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-brand-gold">
                          {group.items.length} {group.items.length === 1 ? "practice" : "practices"}
                          <ArrowRight size={13} className="ml-2 inline transition-transform group-hover:translate-x-1" />
                        </p>
                      )}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── INTERNATIONAL ASSOCIATION ───────── */}
      <section className="bg-brand-ivory">
        <div className="container grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">International Reach</p>
            <h2 className="section-title mt-4">
              In association with Curtis, Mallet-Prevost, Colt &amp; Mosle LLP
            </h2>
            <span className="gold-rule mt-8" />
            <p className="prose-legal mt-8">
              Curtis is a full-service international law firm headquartered in New York, with
              offices across the United States, Europe, Latin America, the Middle East and Asia.
              Our in-depth local knowledge, together with Curtis&rsquo; international reach and
              expertise, allows us to deliver value-added services on cross-border transactions
              and disputes.
            </p>
          </Reveal>
          <Reveal delay={120} className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
            <Image
              src="/corporate_real_estate.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
          </Reveal>
        </div>
      </section>

      {/* ───────── PEOPLE ───────── */}
      <section className="section bg-white">
        <div className="container">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Our People</p>
              <h2 className="section-title mt-4">Led by experienced practitioners</h2>
            </div>
            <Link href="/people" className="link-arrow group">
              Meet the team
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {leadership.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <PersonTile person={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── INSIGHTS ───────── */}
      {latest.length > 0 && (
        <section className="section border-t border-slate-200 bg-white pt-20">
          <div className="container">
            <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Knowledge &amp; Insights</p>
                <h2 className="section-title mt-4">Latest updates</h2>
              </div>
              <Link href="/insights" className="link-arrow group">
                All insights
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <PostCard slug={p.slug} title={p.title} date={p.date} excerpt={p.excerpt} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────── CONTACT BAND ───────── */}
      <ContactBand />
    </>
  );
}
