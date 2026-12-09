import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactBand from "@/components/ContactBand";
import { visiblePracticeGroups, practiceAreaDetails } from "@/data/practice-areas";
import { people } from "@/data/people";
import { toSlug } from "@/lib/slug";

export const metadata = {
  title: "Practice Areas",
  description:
    "Corporate, capital markets, M&A, private equity, commercial litigation, international arbitration, corporate real estate and more.",
};

export default function PracticeAreasPage() {
  const details = new Map(practiceAreaDetails.map((d) => [d.slug, d]));
  const teamSize = (slug: string) => people.filter((p) => p.practices?.includes(slug)).length;

  return (
    <>
      <PageHero
        eyebrow="Our Expertise"
        title="Practice Areas"
        intro="Focused expertise across corporate, capital markets, commercial disputes and cross-border work."
        image="/practice-hero.webp"
        crumbs={[{ label: "Practice Areas" }]}
      />

      {/* Intro */}
      <section className="section pb-10">
        <div className="container grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="section-title">Practical advice, delivered by experienced practitioners.</h2>
            <span className="gold-rule mt-8" />
          </Reveal>
          <Reveal className="prose-legal lg:col-span-7" delay={120}>
            <p>
              Our lawyers have practised at major international and local law firms and at large
              SGX-ST listed companies, and pride themselves on delivering commercial, efficient,
              incisive and client-focused solutions.
            </p>
            <p>
              Our practice areas include mergers &amp; acquisitions, capital markets, commercial
              litigation, international arbitration, private equity, transactions with PRC
              elements, corporate real estate and corporate secretarial services.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Groups */}
      <section className="pb-24">
        <div className="container">
          {visiblePracticeGroups.map((group, gi) => (
            <Reveal
              key={group.title}
              as="div"
              className="grid gap-6 border-t border-slate-200 py-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-display text-lg text-brand-gold">{String(gi + 1).padStart(2, "0")}</span>
                <h2 id={toSlug(group.title)} className="mt-2 scroll-mt-28 text-3xl sm:text-[34px]">
                  {group.title}
                </h2>
              </div>
              <ul className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:col-span-8">
                {group.items.map((item) => {
                  const d = details.get(item.slug);
                  const n = teamSize(item.slug);
                  return (
                    <li key={item.slug} className="bg-white">
                      <Link
                        href={`/practice-areas/${item.slug}`}
                        className="group flex h-full flex-col gap-2 px-6 py-6 transition-colors hover:bg-brand-ivory"
                      >
                        <span className="flex items-start justify-between gap-4">
                          <span className="font-display text-[22px] leading-tight text-brand">{item.name}</span>
                          <ArrowUpRight
                            size={18}
                            className="mt-1 shrink-0 text-brand-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                        {d?.summary && <span className="text-sm leading-relaxed text-slate-600">{d.summary}</span>}
                        {n > 0 && (
                          <span className="mt-auto pt-2 text-[11.5px] uppercase tracking-[0.14em] text-slate-400">
                            {n} {n === 1 ? "team member" : "team members"}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
                {/* keep the grid even */}
                {group.items.length % 2 === 1 && <li className="hidden bg-white sm:block" aria-hidden />}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}
