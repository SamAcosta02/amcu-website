import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import { Button } from "@/components/Button";
import { getAboutPage } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce quiénes somos en Amistad Cumbres: nuestra misión, nuestra historia y lo que creemos.",
};

export default async function NosotrosPage() {
  const about = await getAboutPage();

  return (
    <>
      <PageHeader
        eyebrow="Nosotros"
        title="Quiénes somos"
        description={about.mission}
      />

      {/* Historia */}
      <Section className="bg-cream">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Nuestra historia" title="Una familia con propósito" />
          <div className="space-y-4 text-lg leading-relaxed text-steel">
            {about.story.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Pastores */}
      {about.pastors?.length ? (
        <Section className="bg-white">
          <SectionHeading
            eyebrow="Liderazgo"
            title="Nuestros pastores"
            align="center"
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-2">
            {about.pastors.map((pastor, index) => (
              <div key={index} className="flex flex-col">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-petrol to-steel">
                  {pastor.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={pastor.imageUrl}
                      alt={pastor.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  )}
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-petrol">
                  {pastor.name}
                </h3>
                {pastor.role && (
                  <p className="mt-1 font-display text-sm font-bold uppercase tracking-wide text-steel">
                    {pastor.role}
                  </p>
                )}
                {pastor.bio && (
                  <p className="mt-4 leading-relaxed text-steel">{pastor.bio}</p>
                )}
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* Valores */}
      {about.values.length > 0 && (
        <Section className="bg-white">
          <SectionHeading
            eyebrow="Nuestros valores"
            title="Lo que nos mueve"
            align="center"
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {about.values.map((value, index) => (
              <div
                key={index}
                className="rounded-2xl bg-cream p-7 text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-petrol font-display text-lg font-black text-cream">
                  {index + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-petrol">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Lo que creemos */}
      {about.beliefs.length > 0 && (
        <Section className="bg-cream">
          <SectionHeading
            eyebrow="Lo que creemos"
            title="Nuestra fe"
            description="Estos son los fundamentos que dan forma a nuestra vida como iglesia."
          />
          <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {about.beliefs.map((belief, index) => (
              <div key={index} className="border-l-2 border-gold pl-6">
                <h3 className="font-display text-xl font-bold text-petrol">
                  {belief.title}
                </h3>
                <p className="mt-2 leading-relaxed text-steel">
                  {belief.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <section className="bg-petrol-dark">
        <div className="mx-auto flex max-w-content flex-col items-center gap-6 px-5 py-20 text-center sm:px-8">
          <h2 className="heading-xl max-w-2xl text-3xl text-cream sm:text-4xl">
            Nos encantaría conocerte
          </h2>
          <p className="max-w-xl text-lg text-cream/80">
            La mejor forma de conocernos es viviéndolo. Ven a una reunión y
            forma parte de la familia.
          </p>
          <Button href="/visita" variant="light">
            Planea tu visita
          </Button>
        </div>
      </section>
    </>
  );
}
