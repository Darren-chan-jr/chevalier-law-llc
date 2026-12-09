import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate } from "@/data/insights";

/** Text-led article card: works with or without a cover image. */
export default function PostCard({
  slug,
  title,
  date,
  excerpt,
  tag,
}: {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  tag?: string;
  image?: string; // kept for compatibility; not shown
}) {
  return (
    <Link
      href={`/insights/${encodeURIComponent(slug)}`}
      className="group flex h-full flex-col border border-slate-200 bg-white p-8 transition-colors duration-300 hover:border-brand-gold"
    >
      <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-slate-500">
        <time dateTime={date}>{formatPostDate(date)}</time>
        {tag && (
          <>
            <span className="h-3 w-px bg-slate-300" />
            <span className="text-brand-gold">{tag}</span>
          </>
        )}
      </div>
      <h3 className="mt-5 text-[26px] leading-tight transition-colors group-hover:text-brand-light">{title}</h3>
      {excerpt && <p className="mt-4 line-clamp-3 leading-relaxed text-slate-600">{excerpt}</p>}
      <span className="link-arrow mt-auto pt-8">
        Read more
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
