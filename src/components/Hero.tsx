import { Container } from "./Container";
import { Button } from "./Button";
import { Monogram } from "./Logo";

/**
 * Hero a pantalla con video de fondo (estilo de marca AMCU).
 *
 * - `backgroundVideo`: URL del video de fondo (se administra desde Sanity). Si no
 *   hay video, se muestra el `backgroundImage` como poster y, en su defecto, el
 *   degradado de marca, así que el hero nunca se ve roto.
 * - `backgroundImage`: imagen de respaldo (poster) mientras carga o si no hay video.
 */
export function Hero({
  tagline,
  backgroundVideo,
  backgroundImage,
}: {
  tagline?: string;
  backgroundVideo?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-petrol">
      {/* Degradado de marca de respaldo (visible si no carga el video) */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-petrol via-petrol to-steel-dark"
        aria-hidden="true"
      />

      {/* Video de fondo en bucle, silenciado y sin controles */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={backgroundImage}
        aria-hidden="true"
      >
        {backgroundVideo && <source src={backgroundVideo} type="video/mp4" />}
      </video>

      {/* Oscurecido general para legibilidad del texto */}
      <div className="absolute inset-0 bg-petrol/30" aria-hidden="true" />

      {/* Degradado oscuro que sube desde abajo */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-petrol via-petrol/40 to-transparent"
        aria-hidden="true"
      />

      {/* Halo dorado decorativo */}
      <div
        className="absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex min-h-[78vh] flex-col justify-center py-24">
          <Monogram tone="light" className="text-3xl animate-fade-up sm:text-4xl" />
          <h1 className="heading-xl mt-8 max-w-4xl text-5xl text-cream animate-fade-up sm:text-6xl lg:text-7xl">
            Bienvenido a<br />
            <span className="text-gold">amistad cumbres</span>
          </h1>
          {tagline && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85 animate-fade-up">
              {tagline}
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up">
            <Button href="/visita" variant="light">
              Planea tu visita
            </Button>
            <Button href="/predicas" variant="ghost">
              Ver prédicas
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
