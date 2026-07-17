import { clsx } from "@/lib/clsx";

/**
 * Monograma AMCU dibujado en CSS (sin imagen) para que sea nítido en cualquier
 * tamaño. Reproduce la marca de 2x2: A M / C U.
 */
export function Monogram({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const color = tone === "light" ? "text-cream" : "text-petrol";
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "inline-grid w-fit grid-cols-2 place-items-center gap-x-0.1 gap-y-0 font-display font-black leading-[0.82]",
        color,
        className
      )}
    >
      <span>A</span>
      <span className="inline-block -rotate-90">M</span>
      <span className="inline-block rotate-90">C</span>
      <span>U</span>
    </span>
  );
}

/**
 * Logotipo con texto: monograma + nombre. Usado en el encabezado.
 */
export function Logo({
  tone = "light",
  withWordmark = true,
}: {
  tone?: "light" | "dark";
  withWordmark?: boolean;
}) {
  const textColor = tone === "light" ? "text-cream" : "text-petrol";
  return (
    <span className="flex items-center gap-3">
      <Monogram tone={tone} className="text-lg" />
      {withWordmark && (
        <span className={clsx("flex flex-col leading-none", textColor)}>
          <span className="font-display text-base font-extrabold lowercase tracking-tight">
            amistad
          </span>
          <span className="font-display text-[0.7rem] font-semibold lowercase tracking-[0.2em] opacity-80">
            cumbres
          </span>
        </span>
      )}
    </span>
  );
}

/**
 * Wordmark grande "amistad cumbres" para secciones claras y el pie de página.
 */
export function Wordmark({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const color = tone === "light" ? "text-cream" : "text-steel";
  return (
    <span
      className={clsx(
        "font-display font-extrabold lowercase leading-none tracking-tight",
        color,
        className
      )}
    >
      amistad <span className="font-semibold opacity-80">cumbres</span>
    </span>
  );
}
