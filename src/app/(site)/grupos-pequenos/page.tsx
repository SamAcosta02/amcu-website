import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { GroupDirectory } from "@/components/GroupDirectory";
import { getSmallGroups } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "Grupos Pequeños",
  description:
    "Encuentra un grupo pequeño en Amistad Cumbres. Grupos de matrimonios y mujeres, presenciales y en línea.",
};

export default async function GruposPequenosPage() {
  const groups = await getSmallGroups();

  return (
    <>
      <PageHeader
        eyebrow="Grupos Pequeños"
        title="Crece en comunidad"
        description="Los grupos pequeños son el lugar ideal para conocer gente, estudiar la Biblia y caminar juntos en la fe."
      />

      <Section className="bg-cream">
        {groups.length > 0 ? (
          <GroupDirectory groups={groups} />
        ) : (
          <p className="text-center text-lg text-steel">
            Pronto compartiremos información de nuestros grupos pequeños.
          </p>
        )}
      </Section>

      <section className="bg-petrol-dark">
        <div className="mx-auto flex max-w-content flex-col items-center gap-6 px-5 py-20 text-center sm:px-8">
          <h2 className="heading-xl max-w-2xl text-3xl text-cream sm:text-4xl">
            ¿Tienes dudas?
          </h2>
          <p className="max-w-xl text-lg text-cream/80">
            Escríbenos o visítanos un fin de semana y con gusto te ayudamos a
            encontrar el grupo ideal para ti.
          </p>
          <Button href="/visita" variant="light">
            Planea tu visita
          </Button>
        </div>
      </section>
    </>
  );
}
