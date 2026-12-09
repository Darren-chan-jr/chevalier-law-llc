import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import { publishedPosts } from "@/data/insights";

export const metadata = {
  title: "Knowledge & Insights",
  description:
    "Legal updates and publications on the latest legal and regulatory developments that matter to our clients and friends.",
};

export default function InsightsPage() {
  const posts = [...publishedPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        eyebrow="Knowledge & Insights"
        title="Legal updates and publications"
        intro="The latest legal and regulatory developments that matter to our clients and friends."
        image="/insights/hero.webp"
        crumbs={[{ label: "Knowledge & Insights" }]}
      />

      <section className="section pt-16">
        <div className="container">
          <p className="max-w-3xl border-l-2 border-brand-gold pl-5 text-sm leading-relaxed text-slate-500">
            The legal updates and publications on this site are for general information only and
            should not be considered legal advice.
          </p>

          {posts.length === 0 ? (
            <div className="mt-12 border border-slate-200 bg-brand-ivory p-10 text-center sm:p-14">
              <h2 className="text-3xl">Articles coming soon</h2>
              <span className="gold-rule mx-auto mt-5" />
              <p className="mx-auto mt-6 max-w-xl text-slate-600">
                Our first legal updates will be published here shortly. In the meantime, follow us on{" "}
                <a href="https://www.linkedin.com/company/chevalierlawllc" target="_blank" rel="noreferrer" className="text-brand underline decoration-brand-gold underline-offset-4">
                  LinkedIn
                </a>{" "}
                or contact us with any questions.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 80}>
                  <PostCard slug={p.slug} title={p.title} date={p.date} excerpt={p.excerpt} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
