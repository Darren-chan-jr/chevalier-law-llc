"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import PersonTile from "@/components/PeopleTile";
import type { Person } from "@/data/people";

type Group = { key: string; label: string; match: (title: string) => boolean };

const GROUPS: Group[] = [
  { key: "all", label: "All", match: () => true },
  { key: "directors", label: "Directors", match: (t) => /^(managing )?director$/i.test(t.trim()) },
  { key: "senior", label: "Associate Directors & Counsel", match: (t) => /associate director|counsel/i.test(t) },
  { key: "associates", label: "Associates", match: (t) => /^(senior )?associate$/i.test(t.trim()) },
  { key: "staff", label: "Paralegals", match: (t) => /paralegal|trainee/i.test(t) },
];

export default function PeopleDirectory({ people }: { people: Pick<Person, "slug" | "name" | "title" | "photo">[] }) {
  const [group, setGroup] = useState("all");
  const [q, setQ] = useState("");

  // Only show filter buttons that have at least one person
  const groups = GROUPS.filter((g) => g.key === "all" || people.some((p) => g.match(p.title)));

  const shown = useMemo(() => {
    const g = GROUPS.find((x) => x.key === group) ?? GROUPS[0];
    const term = q.trim().toLowerCase();
    return people.filter((p) => g.match(p.title) && (!term || p.name.toLowerCase().includes(term)));
  }, [people, group, q]);

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by role" className="-mx-1 flex flex-wrap gap-2">
          {groups.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGroup(g.key)}
              aria-pressed={group === g.key}
              className={`mx-1 border px-4 py-2 text-[12.5px] font-medium uppercase tracking-[0.12em] transition-colors ${
                group === g.key
                  ? "border-brand bg-brand text-white"
                  : "border-slate-300 text-slate-600 hover:border-brand hover:text-brand"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Search by name</span>
          <Search size={16} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name"
            className="w-full border-0 border-b border-slate-300 bg-transparent py-2 pl-7 text-sm placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-0"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        {shown.length} {shown.length === 1 ? "person" : "people"}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p) => (
          <PersonTile key={p.slug} person={p} />
        ))}
      </div>
    </>
  );
}
