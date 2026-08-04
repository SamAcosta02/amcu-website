import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { Container } from "@/components/Container";
import { ServiceTimes } from "@/components/ServiceTimes";
import { EventCard } from "@/components/EventCard";
import { SermonCard } from "@/components/SermonCard";
import { MinistryCard } from "@/components/MinistryCard";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Button } from "@/components/Button";
import { ArrowRightIcon } from "@/components/icons";
import {
  getMinistries,
  getPosts,
  getSermons,
  getSiteSettings,
} from "@/sanity/fetch";
import { formatDateEs } from "@/lib/format";
import { upcomingPosts } from "@/lib/events";

export default async function HomePage() {
  const [settings, posts, sermons, ministries] = await Promise.all([
    getSiteSettings(),
    getPosts(),
    getSermons(),
    getMinistries(),
  ]);

  const featuredSermon = sermons[0];
  const visiblePosts = upcomingPosts(posts).slice(0, 3);
  const featuredMinistries = ministries.slice(0, 3);

  return (
    <>
      <Hero
        tagline={settings.tagline}
        backgroundVideo={settings.heroVideoUrl ?? undefined}
        backgroundImage={settings.heroPosterUrl ?? undefined}
      />

      {/* Bienvenida */}
      <Section className="bg-cream">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-steel">Bienvenido a casa</p>
            <h2 className="heading-xl mt-3 text-3xl text-petrol sm:text-4xl lg:text-5xl">
              Un lugar para creer, pertenecer y crecer
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel">
              En Amistad Cumbres creemos que la vida es mejor en comunidad. Ya
              sea que estés explorando la fe por primera vez o buscando una
              familia espiritual, aquí tienes un lugar.
            </p>
            <div className="mt-8">
              <Button href="/nosotros" variant="outline">
                Conoce más de nosotros
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat number="5" label="Ministerios activos" />
            <Stat number="3" label="Reuniones por semana" />
            <Stat number="+10" label="Años sirviendo a Monterrey" />
            <Stat number="∞" label="Lugar para ti" />
          </div>
        </div>
      </Section>

      {/* Horarios */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="Horarios"
          title="Reúnete con nosotros"
          description="Te esperamos en cualquiera de nuestras reuniones generales."
        />
        <div className="mt-10">
          <ServiceTimes times={settings.serviceTimes} />
        </div>
      </Section>

      {/* Qué está pasando */}
      {visiblePosts.length > 0 && (
        <Section className="bg-cream">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Próximos eventos"
              title="¿Qué está pasando?"
            />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <EventCard key={post._id} post={post} />
            ))}
          </div>
        </Section>
      )}

      {/* Última prédica */}
      {featuredSermon && (
        <Section className="bg-petrol">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <VideoEmbed
              videoType={featuredSermon.videoType}
              url={featuredSermon.videoUrl}
              title={featuredSermon.title}
            />
            <div>
              <p className="eyebrow text-cream/70">Última prédica</p>
              <h2 className="heading-xl mt-3 text-3xl text-cream sm:text-4xl">
                {featuredSermon.title}
              </h2>
              <p className="mt-2 text-cream/70">
                {formatDateEs(featuredSermon.date)}
                {featuredSermon.speaker ? ` · ${featuredSermon.speaker}` : ""}
              </p>
              {featuredSermon.description && (
                <p className="mt-5 text-lg leading-relaxed text-cream/85">
                  {featuredSermon.description}
                </p>
              )}
              <div className="mt-8">
                <Button href="/predicas" variant="light">
                  Ver todas las prédicas
                </Button>
              </div>
            </div>
          </div>

          {sermons.length > 1 && (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sermons.slice(1, 4).map((sermon) => (
                <SermonCard key={sermon._id} sermon={sermon} />
              ))}
            </div>
          )}
        </Section>
      )}

      {/* Ministerios */}
      {featuredMinistries.length > 0 && (
        <Section className="bg-cream">
          <SectionHeading
            eyebrow="Conéctate"
            title="Encuentra tu lugar"
            description="Tenemos un espacio para cada etapa de la vida. Da el siguiente paso y conéctate."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredMinistries.map((ministry) => (
              <MinistryCard key={ministry._id} ministry={ministry} />
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/ministerios"
              className="link-underline inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-petrol"
            >
              Ver todos los ministerios
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </Section>
      )}

      {/* CTA visita */}
      <section className="bg-petrol-dark">
        <Container>
          <div className="flex flex-col items-center gap-6 py-20 text-center">
            <h2 className="heading-xl max-w-3xl text-3xl text-cream sm:text-4xl lg:text-5xl">
              Te esperamos este fin de semana
            </h2>
            <p className="max-w-xl text-lg text-cream/80">
              Da el primer paso. Ven tal como eres y descubre lo que Dios tiene
              para tu vida.
            </p>
            <Button href="/visita" variant="light">
              Planea tu visita
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-petrol/5">
      <p className="font-display text-4xl font-black text-petrol">{number}</p>
      <p className="mt-1 text-sm text-steel">{label}</p>
    </div>
  );
}
