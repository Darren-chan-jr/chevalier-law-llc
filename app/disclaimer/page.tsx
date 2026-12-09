import PageHero from "@/components/PageHero";

export const metadata = { title: "Disclaimer" };

/*
 * General website disclaimer. Please have the firm review and approve this wording
 * (and supply a privacy / PDPA notice) before the site goes live.
 */
export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" size="sm" crumbs={[{ label: "Disclaimer" }]} />
      <section className="section pt-16">
        <div className="container">
          <div className="prose-legal">
            <p>
              The information on this website is provided for general information only. It does
              not constitute legal advice and should not be relied on as such. You should obtain
              specific legal advice on your particular circumstances.
            </p>
            <p>
              Accessing this website, or contacting Chevalier Law LLC through it, does not create
              a lawyer–client relationship. Please do not send confidential information to us until
              we have confirmed that we are able to act for you.
            </p>
            <p>
              While we take care to keep the content of this website accurate and up to date, we
              make no representation or warranty as to its accuracy or completeness, and accept no
              liability for any loss arising from reliance on it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
