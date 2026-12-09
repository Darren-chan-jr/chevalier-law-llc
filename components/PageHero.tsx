import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

/**
 * Shared hero for inner pages: photo + navy gradient, left-aligned title,
 * optional eyebrow, intro line and breadcrumb. The fixed header sits on top of it.
 */
export default function PageHero({
  title,
  eyebrow,
  intro,
  image,
  imagePosition = "center",
  crumbs,
  size = "md",
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  image?: string;
  imagePosition?: string;
  crumbs?: Crumb[];
  size?: "sm" | "md";
}) {
  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-brand text-white ${
        size === "sm" ? "min-h-[340px] sm:min-h-[380px]" : "min-h-[400px] sm:min-h-[480px]"
      }`}
    >
      {image && (
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: imagePosition }}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark/95 via-brand/80 to-brand/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-brand-dark/60 to-transparent" />

      <div className="container pb-14 pt-32 sm:pb-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-white/60">
              <li>
                <Link href="/" className="hover:text-white">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight size={12} aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">{c.label}</Link>
                  ) : (
                    <span className="text-white/90" aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[42px] leading-[1.05] text-white sm:text-6xl">{title}</h1>
        <span className="gold-rule mt-6" />
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}
