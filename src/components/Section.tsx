import { clsx } from "@/lib/clsx";
import { Container } from "./Container";

export function Section({
  children,
  className,
  containerClassName,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={clsx("py-16 sm:py-24", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  const titleColor = tone === "light" ? "text-cream" : "text-petrol";
  const eyebrowColor = tone === "light" ? "text-cream/70" : "text-steel";
  const descColor = tone === "light" ? "text-cream/80" : "text-steel";
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      {eyebrow && <p className={clsx("eyebrow mb-3", eyebrowColor)}>{eyebrow}</p>}
      <h2
        className={clsx(
          "heading-xl text-3xl sm:text-4xl lg:text-5xl",
          titleColor
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={clsx("mt-4 text-base leading-relaxed sm:text-lg", descColor)}>
          {description}
        </p>
      )}
    </div>
  );
}
