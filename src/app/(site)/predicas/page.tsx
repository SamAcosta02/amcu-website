import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { VideoEmbed } from "@/components/VideoEmbed";
import { SermonCard } from "@/components/SermonCard";
import { getSermons } from "@/sanity/fetch";
import { formatDateEs } from "@/lib/format";

export const metadata: Metadata = {
  title: "Prédicas",
  description:
    "Mira y vuelve a vivir las prédicas de Amistad Cumbres. Mensajes que transforman, disponibles cuando quieras.",
};

export default async function PredicasPage() {
  const sermons = await getSermons();
  const [featured, ...rest] = sermons;

  return (
    <>
      <PageHeader
        eyebrow="Prédicas"
        title="Mensajes que transforman"
        description="Vuelve a escuchar la Palabra cuando quieras. Cada semana subimos nuevas prédicas para ti."
      />

      {featured && (
        <Section className="bg-cream">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <VideoEmbed
              videoType={featured.videoType}
              url={featured.videoUrl}
              title={featured.title}
            />
            <div>
              <p className="eyebrow text-steel">Más reciente</p>
              <h2 className="heading-xl mt-3 text-3xl text-petrol sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-2 text-steel">
                {formatDateEs(featured.date)}
                {featured.speaker ? ` · ${featured.speaker}` : ""}
              </p>
              {featured.scripture && (
                <p className="mt-1 font-medium text-steel">{featured.scripture}</p>
              )}
              {featured.description && (
                <p className="mt-5 text-lg leading-relaxed text-steel">
                  {featured.description}
                </p>
              )}
            </div>
          </div>
        </Section>
      )}

      {rest.length > 0 && (
        <Section className="bg-white">
          <h2 className="heading-xl text-2xl text-petrol sm:text-3xl">
            Prédicas anteriores
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((sermon) => (
              <SermonCard key={sermon._id} sermon={sermon} />
            ))}
          </div>
        </Section>
      )}

      {sermons.length === 0 && (
        <Section className="bg-cream">
          <p className="text-center text-lg text-steel">
            Pronto compartiremos nuestras prédicas aquí.
          </p>
        </Section>
      )}
    </>
  );
}
