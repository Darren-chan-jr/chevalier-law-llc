import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Person } from "@/data/people";

/** Card used on the People page, the homepage and practice pages. */
export default function PersonTile({ person }: { person: Pick<Person, "slug" | "name" | "title" | "photo"> }) {
  return (
    <Link href={`/people/${person.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200">
        {!person.photo && (
          // No photo yet: show initials on navy
          <div className="absolute inset-0 flex items-center justify-center bg-brand">
            <span className="font-display text-6xl tracking-wide text-brand-gold-light">
              {person.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}
            </span>
          </div>
        )}
        {person.photo && (
          <Image
            src={person.photo}
            alt={person.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        {/* gold bar that slides in on hover */}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-gold transition-transform duration-500 group-hover:scale-x-100" />
      </div>
      <div className="mt-4">
        <h3 className="text-[22px] leading-tight transition-colors group-hover:text-brand-light sm:text-2xl">
          {person.name}
        </h3>
        {person.title && <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-slate-500">{person.title}</p>}
        <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-gold opacity-0 transition-opacity group-hover:opacity-100">
          View profile <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  );
}
