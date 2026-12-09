import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Mail, Phone, Smartphone, UserRoundPlus } from "lucide-react";
import { getPerson, people } from "@/data/people";
import { practiceAreaDetails, visiblePracticeGroups } from "@/data/practice-areas";
import Reveal from "@/components/Reveal";
import ContactBand from "@/components/ContactBand";

export async function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getPerson(params.slug);
  if (!p) return {};
  return {
    title: p.title ? `${p.name}, ${p.title}` : p.name,
    description: p.profilePending ? `${p.name} at Chevalier Law LLC.` : p.biography?.[0],
  };
}

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

function vCard(p: NonNullable<ReturnType<typeof getPerson>>) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${p.name}`,
    "ORG:Chevalier Law LLC",
    `TITLE:${p.title}`,
    p.email && `EMAIL;TYPE=WORK:${p.email}`,
    p.phone && `TEL;TYPE=WORK,VOICE:${p.phone}`,
    p.mobile && `TEL;TYPE=CELL:${p.mobile}`,
    "ADR;TYPE=WORK:;;112 Robinson Road #04-02;Singapore;;068902;Singapore",
    "URL:https://chevalierlawllc.com",
    "END:VCARD",
  ].filter(Boolean);
  return `data:text/vcard;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export default function PersonPage({ params }: { params: { slug: string } }) {
  const person = getPerson(params.slug);
  if (!person) notFound();

  const pending = !!person.profilePending;
  const bio = pending ? [] : person.biography ?? [];
  const experience = pending ? [] : person.experience ?? [];
  const awards = pending ? [] : person.awards ?? [];
  const visible = new Set(visiblePracticeGroups.flatMap((g) => g.items.map((i) => i.slug)));
  const practiceLinks = (person.practices ?? [])
        .filter((s) => visible.has(s))
        .map((s) => ({ slug: s, name: practiceAreaDetails.find((d) => d.slug === s)?.name ?? s }));
  const areas = person.practiceAreas ?? [];
  const quals = pending ? [] : (person.qualifications ?? []).filter((q) => q.trim());

  const sections = [
    { id: "biography", label: "Biography", show: true },
    { id: "experience", label: "Relevant Experience", show: experience.length > 0 },
    { id: "awards", label: "Awards & Accolades", show: awards.length > 0 },
    { id: "practice-areas", label: "Practice Areas", show: areas.length > 0 || practiceLinks.length > 0 },
    { id: "qualifications", label: "Qualifications", show: quals.length > 0 },
  ].filter((s) => s.show);

  return (
    <>
      {/* ───────── PROFILE HEADER ───────── */}
      <section className="relative isolate overflow-hidden bg-brand text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(177,157,112,0.18),transparent_55%)]" />
        <div className="container grid items-end gap-10 pt-32 md:grid-cols-12 md:pt-36">
          <div className="pb-12 md:col-span-7 md:pb-16">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-white/60">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li className="flex items-center gap-1.5"><ChevronRight size={12} aria-hidden /><Link href="/people" className="hover:text-white">People</Link></li>
                <li className="flex items-center gap-1.5"><ChevronRight size={12} aria-hidden /><span className="text-white/90" aria-current="page">{person.name}</span></li>
              </ol>
            </nav>
            <p className="eyebrow">{person.title || "Our People"}</p>
            <h1 className="mt-4 text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">{person.name}</h1>
            <span className="gold-rule mt-8" />

            {!pending && (
              <ul className="mt-8 space-y-2 text-white/80">
                {person.email && (
                  <li className="flex items-center gap-3">
                    <Mail size={16} className="text-brand-gold" />
                    <a href={`mailto:${person.email}`} className="hover:text-white">{person.email}</a>
                  </li>
                )}
                {person.phone && (
                  <li className="flex items-center gap-3">
                    <Phone size={16} className="text-brand-gold" />
                    <a href={telHref(person.phone)} className="hover:text-white">{person.phone}</a>
                  </li>
                )}
                {person.mobile && (
                  <li className="flex items-center gap-3">
                    <Smartphone size={16} className="text-brand-gold" />
                    <a href={telHref(person.mobile)} className="hover:text-white">{person.mobile}</a>
                  </li>
                )}
              </ul>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              {!pending && person.email ? (
                <a href={`mailto:${person.email}`} className="btn-gold">
                  <Mail size={15} /> Send an email
                </a>
              ) : (
                <Link href="/contact" className="btn-gold">Contact the firm</Link>
              )}
              {!pending && (
                <a href={vCard(person)} download={`${person.slug}.vcf`} className="btn-outline-light">
                  <UserRoundPlus size={15} /> Save contact
                </a>
              )}
            </div>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:mr-0">
            <div className="absolute -left-4 -top-4 hidden h-full w-full border border-brand-gold/40 md:block" />
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-gradient-to-b from-slate-100 to-slate-300">
              {!person.photo && (
                <span className="font-display text-8xl text-brand/40">
                  {person.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}
                </span>
              )}
              {person.photo && (
                <Image
                  src={person.photo}
                  alt={person.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover object-top"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── BODY ───────── */}
      <section className="section pt-16">
        <div className="container grid gap-12 lg:grid-cols-12">
          {/* Section nav */}
          {sections.length > 1 && (
            <aside className="hidden lg:col-span-3 lg:block">
              <nav aria-label="Profile sections" className="sticky top-28">
                <p className="eyebrow">On this page</p>
                <ul className="mt-5 border-l border-slate-200">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="-ml-px block border-l border-transparent py-2 pl-5 text-sm text-slate-600 transition-colors hover:border-brand-gold hover:text-brand"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Link href="/people" className="link-arrow mt-10 text-[12px]">← All people</Link>
              </nav>
            </aside>
          )}

          <div className={sections.length > 1 ? "lg:col-span-9" : "lg:col-span-12"}>
            <Reveal as="section">
              <h2 id="biography" className="text-4xl">Biography</h2>
              <span className="gold-rule mt-5" />
              <div className="prose-legal mt-8">
                {pending ? (
                  <p>
                    A full profile for {person.name} will be published shortly. In the meantime,
                    please contact us at{" "}
                    <a href="mailto:info@chevalierlawllc.com" className="text-brand underline decoration-brand-gold underline-offset-4">
                      info@chevalierlawllc.com
                    </a>{" "}
                    or +65 6980 8710.
                  </p>
                ) : (
                  bio.map((p, i) => <p key={i}>{p}</p>)
                )}
              </div>
            </Reveal>

            {experience.length > 0 && (
              <Reveal as="section" className="mt-16 border-t border-slate-200 pt-16">
                <h2 id="experience" className="text-4xl">Relevant Experience</h2>
                <span className="gold-rule mt-5" />
                <div className="prose-legal mt-8">
                  <ul>
                    {experience.map((e, i) => <li key={i}>{e}</li>)}
                  </ul>
                </div>
              </Reveal>
            )}

            {awards.length > 0 && (
              <Reveal as="section" className="mt-16 border-t border-slate-200 pt-16">
                <h2 id="awards" className="text-4xl">Awards &amp; Accolades</h2>
                <span className="gold-rule mt-5" />
                <div className="prose-legal mt-8">
                  <ul>
                    {awards.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
              </Reveal>
            )}

            {(areas.length > 0 || practiceLinks.length > 0) && (
              <Reveal as="section" className="mt-16 border-t border-slate-200 pt-16">
                <h2 id="practice-areas" className="text-4xl">Practice Areas</h2>
                <span className="gold-rule mt-5" />
                {areas.length > 0 && (
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {areas.map((a) => (
                      <li key={a} className="border border-slate-300 px-4 py-2 text-sm text-slate-700">{a}</li>
                    ))}
                  </ul>
                )}
                {practiceLinks.length > 0 && (
                  <>
                    <p className="mt-10 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-slate-500">See the practice pages</p>
                    <ul className="mt-4 grid gap-px bg-slate-200 sm:grid-cols-2">
                      {practiceLinks.map((pl) => (
                        <li key={pl.slug} className="bg-white">
                          <Link
                            href={`/practice-areas/${pl.slug}`}
                            className="group flex items-center justify-between gap-3 px-5 py-4 text-brand transition-colors hover:bg-brand-ivory"
                          >
                            {pl.name}
                            <ChevronRight size={16} className="text-brand-gold transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                      {practiceLinks.length % 2 === 1 && <li className="hidden bg-white sm:block" aria-hidden />}
                    </ul>
                  </>
                )}
              </Reveal>
            )}

            {quals.length > 0 && (
              <Reveal as="section" className="mt-16 border-t border-slate-200 pt-16">
                <h2 id="qualifications" className="text-4xl">Qualifications</h2>
                <span className="gold-rule mt-5" />
                <div className="prose-legal mt-8">
                  <ul>
                    {quals.map((q) => <li key={q}>{q}</li>)}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
