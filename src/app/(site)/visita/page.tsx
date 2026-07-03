import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import { ServiceTimes } from "@/components/ServiceTimes";
import { Button } from "@/components/Button";
import { LocationIcon } from "@/components/icons";
import { getVisitInfo } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "Visítanos",
  description:
    "Planea tu visita a Amistad Cumbres en Cumbres, Monterrey. Conoce nuestros horarios, ubicación y qué esperar.",
};

export default async function VisitaPage() {
  const visit = await getVisitInfo();

  return (
    <>
      <PageHeader
        eyebrow="Visítanos"
        title="Planea tu visita"
        description="Queremos que tu primera vez sea fácil y memorable. Aquí tienes todo lo que necesitas saber."
      />

      {/* Horarios */}
      <Section className="bg-cream">
        <SectionHeading
          eyebrow="Horarios"
          title="¿Cuándo nos reunimos?"
        />
        <div className="mt-10">
          <ServiceTimes times={visit.serviceTimes} />
        </div>
      </Section>

      {/* Qué esperar */}
      {visit.whatToExpect.length > 0 && (
        <Section className="bg-white">
          <SectionHeading
            eyebrow="Tu primera vez"
            title="Qué esperar"
            description="Sabemos que visitar una iglesia por primera vez puede generar dudas. Esto es lo que vivirás:"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {visit.whatToExpect.map((item, index) => (
              <div key={index} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/20 font-display text-lg font-black text-petrol">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-petrol">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-steel">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Ubicación */}
      <Section className="bg-cream">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Ubicación" title="Cómo llegar" />
            <p className="mt-6 flex items-start gap-3 text-lg text-steel">
              <LocationIcon className="mt-1 h-6 w-6 shrink-0 text-petrol" />
              {visit.address}
            </p>
            {visit.parkingInfo && (
              <p className="mt-4 text-steel">{visit.parkingInfo}</p>
            )}
            {visit.mapLinkUrl && (
              <div className="mt-8">
                <Button href={visit.mapLinkUrl} variant="primary" external>
                  Abrir en Google Maps
                </Button>
              </div>
            )}
          </div>
          <div className="overflow-hidden rounded-2xl bg-steel/10 shadow-sm">
            {visit.mapEmbedUrl ? (
              <iframe
                src={visit.mapEmbedUrl}
                title="Mapa de ubicación"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[20rem] w-full"
                allowFullScreen
              />
            ) : (
              <div className="flex min-h-[20rem] flex-col items-center justify-center gap-3 p-8 text-center text-steel">
                <LocationIcon className="h-12 w-12" />
                <p className="font-display font-bold text-petrol">
                  Mapa próximamente
                </p>
                <p className="text-sm">
                  Agrega el mapa desde el panel de administración (Visítanos).
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
