import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Error 404" title="Page not found" size="sm" />
      <section className="section">
        <div className="container">
          <p className="prose-legal">The page you are looking for may have moved or no longer exists.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/" className="btn-navy">Back to home</Link>
            <Link href="/contact" className="btn-outline">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
