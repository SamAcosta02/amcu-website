import { Container } from "./Container";
import { Button } from "./Button";
import { Monogram } from "./Logo";

/**
 * Hero a pantalla con fondo degradado (estilo de marca AMCU).
 * Si se agrega una foto en /public/photos/worship.jpg se usa como fondo.
 */
export function Hero({
  tagline,
  backgroundImage = "/photos/worship.jpg",
}: {
  tagline?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-petrol">
      {/* Foto opcional de fondo (cae al degradado si no existe) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-petrol via-petrol to-steel-dark"
        aria-hidden="true"
        style={{ mixBlendMode: "multiply" }}
      />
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
