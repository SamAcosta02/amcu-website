import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { MinistryCard } from "@/components/MinistryCard";
import { Button } from "@/components/Button";
import { getMinistries } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "Ministerios",
  description:
    "Conoce los ministerios de Amistad Cumbres: jóvenes, hombres, formación de líderes, escuela de crecimiento y más.",
};

export default async function MinisteriosPage() {
  const ministries = await getMinistries();

  return (
    <>
      <PageHeader
        eyebrow="Ministerios"
        title="Encuentra tu lugar"
        description="Hay un espacio para cada etapa de tu vida. Conéctate, crece y sirve junto a otros."
      />

      <Section className="bg-cream">
        {ministries.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((ministry) => (
              <MinistryCard key={ministry._id} ministry={ministry} />
            ))}
          </div>
        ) : (
          <p className="text-center text-lg text-steel">
            Pronto compartiremos información de nuestros ministerios.
          </p>
        )}
      </Section>

      <section className="bg-petrol-dark">
        <div className="mx-auto flex max-w-content flex-col items-center gap-6 px-5 py-20 text-center sm:px-8">
          <h2 className="heading-xl max-w-2xl text-3xl text-cream sm:text-4xl">
            ¿No sabes por dónde empezar?
          </h2>
          <p className="max-w-xl text-lg text-cream/80">
            Escríbenos o visítanos un fin de semana y con gusto te ayudamos a
            dar el siguiente paso.
          </p>
          <Button href="/visita" variant="light">
            Planea tu visita
          </Button>
        </div>
      </section>
    </>
  );
}
