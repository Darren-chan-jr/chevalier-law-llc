import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import PersonTile from "@/components/PeopleTile";
import Reveal from "@/components/Reveal";
import { practiceAreaDetails, visiblePracticeGroups } from "@/data/practice-areas";
import { people } from "@/data/people";

export const dynamicParams = false;

const visibleSlugs = new Set(visiblePracticeGroups.flatMap((g) => g.items.map((i) => i.slug)));
const pages = practiceAreaDetails.filter((p) => visibleSlugs.has(p.slug));

export async function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = pages.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.seo?.description ?? p.summary,
  };
}

/* Order lawyers by seniority on practice pages */
const RANK = ["managing director", "director", "of counsel", "associate director", "senior associate", "associate", "paralegal"];
const rank = (title: string) => {
  const i = RANK.indexOf(title.trim().toLowerCase());
  return i === -1 ? RANK.length : i;
};

export default function PracticeAreaPage({ params }: { params: { slug: string } }) {
  const p = pages.find((x) => x.slug === params.slug);
  if (!p) notFound();

  const group = visiblePracticeGroups.find((g) => g.items.some((i) => i.slug === p.slug));
  const related = (group?.items ?? []).filter((i) => i.slug !== p.slug);

  // Lawyers who list this practice in data/people.ts → practices
  const team = people
    .filter((per) => per.practices?.includes(p.slug))
    .sort((a, b) => rank(a.title) - rank(b.title));

  return (
    <>
      <PageHero
        eyebrow={group?.title ?? "Practice Areas"}
        title={p.name}
        intro={p.summary}
        image={p.hero ?? "/practice-hero.webp"}
        crumbs={[{ label: "Practice Areas", href: "/practice-areas" }, { label: p.name }]}
      />

      {/* Quick links within the page */}
      <nav aria-label="On this page" className="sticky top-[72px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container flex gap-8 overflow-x-auto text-[12.5px] font-medium uppercase tracking-[0.14em] text-slate-500">
          <a href="#overview" className="shrink-0 py-4 hover:text-brand">Overview</a>
          <a href="#services" className="shrink-0 py-4 hover:text-brand">Our Work</a>
          {p.matters && p.matters.length > 0 && <a href="#matters" className="shrink-0 py-4 hover:text-brand">Representative Matters</a>}
          {team.length > 0 && <a href="#team" className="shrink-0 py-4 hover:text-brand">Our Team ({team.length})</a>}
        </div>
      </nav>

      <section className="section pt-16">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal as="section">
              <p className="eyebrow">Overview</p>
              <h2 id="overview" className="mt-3 scroll-mt-40 text-4xl">What we do</h2>
              <span className="gold-rule mt-5" />
              <div className="prose-legal mt-8">
                {p.overview.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal as="section" className="mt-16 border-t border-slate-200 pt-16">
              <p className="eyebrow">Our Work</p>
              <h2 id="services" className="mt-3 scroll-mt-40 text-4xl">Our work includes</h2>
              <span className="gold-rule mt-5" />
              <ul className="mt-8 grid gap-px bg-slate-200 sm:grid-cols-2">
                {p.services.map((s) => (
                  <li key={s} className="flex items-start gap-3 bg-white px-5 py-4 text-[15px] leading-relaxed text-slate-700">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-brand-gold" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            {p.matters && p.matters.length > 0 && (
              <Reveal as="section" className="mt-16 border-t border-slate-200 pt-16">
                <p className="eyebrow">Experience</p>
                <h2 id="matters" className="mt-3 scroll-mt-40 text-4xl">Representative matters</h2>
                <span className="gold-rule mt-5" />
                <ol className="mt-8 space-y-6">
                  {p.matters.map((m, i) => (
                    <li key={i} className="flex gap-5">
                      <span className="font-display text-xl leading-7 text-brand-gold">{String(i + 1).padStart(2, "0")}</span>
                      <p className="text-[15.5px] leading-7 text-slate-700">{m}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
          </div>

          <aside className="space-y-8 lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-40">
              {team.length > 0 && (
                <div className="border border-slate-200 p-8">
                  <p className="eyebrow">Key Contacts</p>
                  <ul className="mt-5 space-y-4">
                    {team.slice(0, 3).map((per) => (
                      <li key={per.slug}>
                        <Link href={`/people/${per.slug}`} className="group block">
                          <span className="font-display text-xl text-brand group-hover:text-brand-light">{per.name}</span>
                          <span className="block text-[12px] uppercase tracking-[0.12em] text-slate-500">{per.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {team.length > 3 && (
                    <a href="#team" className="link-arrow mt-6 text-[12px]">
                      Full team <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              )}

              <div className="bg-brand p-8 text-white">
                <p className="eyebrow">Speak to us</p>
                <h3 className="mt-3 text-[28px] leading-tight text-white">Discuss a matter with our team</h3>
                <div className="mt-6 space-y-3 text-sm text-white/80">
                  <a href="tel:+6569808710" className="flex items-center gap-3 hover:text-white">
                    <Phone size={15} className="text-brand-gold" /> +65 6980 8710
                  </a>
                  <a href="mailto:info@chevalierlawllc.com" className="flex items-center gap-3 hover:text-white">
                    <Mail size={15} className="text-brand-gold" /> info@chevalierlawllc.com
                  </a>
                </div>
                <Link href="/contact" className="btn-gold mt-8 w-full">Contact Us</Link>
              </div>

              {related.length > 0 && (
                <div className="border border-slate-200 p-8">
                  <p className="eyebrow">Related practices</p>
                  <ul className="mt-4 divide-y divide-slate-200">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/practice-areas/${r.slug}`}
                          className="group flex items-center justify-between py-3 text-brand hover:text-brand-light"
                        >
                          {r.name}
                          <ArrowRight size={15} className="text-brand-gold transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {team.length > 0 && (
        <section id="team" className="scroll-mt-28 border-t border-slate-200 bg-brand-ivory py-20">
          <div className="container">
            <p className="eyebrow">Our Team</p>
            <h2 className="section-title mt-3">Lawyers in {p.name.replace(/\s*\(.*\)$/, "")}</h2>
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {team.map((per) => (
                <PersonTile key={per.slug} person={per} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
