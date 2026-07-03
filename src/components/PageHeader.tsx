import { Container } from "./Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-petrol">
      <div
        className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-steel/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="max-w-3xl py-20 sm:py-28">
          {eyebrow && <p className="eyebrow mb-4 text-cream/70">{eyebrow}</p>}
          <h1 className="heading-xl text-4xl text-cream sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/85">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
