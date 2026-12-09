import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import ContactBand from "@/components/ContactBand";
import { publishedPosts as insightPosts, formatPostDate, type InsightBlock } from "@/data/insights";

export const dynamicParams = false;

export async function generateStaticParams() {
  // Next.js needs at least one entry for a static export; with no published posts this route simply 404s.
  return insightPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = insightPosts.find((p) => p.slug === params.slug);
  return {
    title: post ? post.title : "Insight",
    description: post?.excerpt ?? "Insight article",
  };
}

export default function InsightArticle({ params }: { params: { slug: string } }) {
  const post = insightPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const more = insightPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={formatPostDate(post.date)}
        title={post.title}
        image="/insights/hero.webp"
        size="sm"
        crumbs={[{ label: "Knowledge & Insights", href: "/insights" }, { label: "Article" }]}
      />

      <section className="section pt-16">
        <div className="container">
          <article className="prose-legal mx-auto">
            {post.excerpt && <p className="font-display text-2xl leading-snug text-brand">{post.excerpt}</p>}
            {(post.content ?? []).map((b, i) => renderBlock(b, i))}
            <p className="!mt-14 border-t border-slate-200 pt-6 text-sm text-slate-500">
              This article is for general information only and does not constitute legal advice.
              For advice on your situation, please{" "}
              <Link href="/contact" className="text-brand underline decoration-brand-gold underline-offset-4">
                contact us
              </Link>
              .
            </p>
          </article>
        </div>
      </section>

      {more.length > 0 && (
        <section className="border-t border-slate-200 bg-brand-ivory py-20">
          <div className="container">
            <h2 className="section-title">More insights</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {more.map((p) => (
                <PostCard key={p.slug} slug={p.slug} title={p.title} date={p.date} excerpt={p.excerpt} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBand />
    </>
  );
}

function renderBlock(b: InsightBlock, key: number) {
  switch (b.type) {
    case "paragraph":
      return <p key={key}>{b.text}</p>;
    case "heading": {
      const L = b.level ?? 2;
      if (L === 2) return <h2 key={key}>{b.text}</h2>;
      if (L === 3) return <h3 key={key}>{b.text}</h3>;
      return <h4 key={key}>{b.text}</h4>;
    }
    case "list":
      return (
        <ul key={key}>
          {b.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={key}>
          <p>{b.text}</p>
          {b.cite && <cite>— {b.cite}</cite>}
        </blockquote>
      );
    default:
      return null;
  }
}
