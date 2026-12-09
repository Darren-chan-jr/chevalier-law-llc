import PageHero from "@/components/PageHero";
import PeopleDirectory from "@/components/PeopleDirectory";
import ContactBand from "@/components/ContactBand";
import { people } from "@/data/people";

export const metadata = {
  title: "Our People",
  description: "Meet the lawyers of Chevalier Law LLC, a Singapore boutique law firm.",
};

export default function PeoplePage() {
  // Pass only what the cards need to the client component
  const cards = people.map(({ slug, name, title, photo }) => ({ slug, name, title, photo }));

  return (
    <>
      <PageHero
        eyebrow="Our People"
        title="Experienced lawyers, personal attention"
        intro="Our lawyers have practised at major international and local law firms and at large SGX-ST listed companies."
        image="/about-hero.webp"
        imagePosition="center 70%"
        crumbs={[{ label: "People" }]}
      />
      <section className="section pt-14">
        <div className="container">
          <PeopleDirectory people={cards} />
        </div>
      </section>
      <ContactBand />
    </>
  );
}
