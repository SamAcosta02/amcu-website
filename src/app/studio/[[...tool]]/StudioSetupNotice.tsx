import { Monogram } from "@/components/Logo";

const steps = [
  {
    title: "Crea tu proyecto de Sanity",
    body: (
      <>
        Entra a{" "}
        <a
          href="https://www.sanity.io/manage"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-gold underline"
        >
          sanity.io/manage
        </a>{" "}
        e inicia sesión (o crea una cuenta gratis). Crea un proyecto nuevo, por
        ejemplo &ldquo;Amistad Cumbres&rdquo;.
      </>
    ),
  },
  {
    title: "Copia el Project ID",
    body: (
      <>
        En la página del proyecto verás el <strong>Project ID</strong>. Cópialo
        y pégalo en el archivo <code className="rounded bg-cream/10 px-1.5 py-0.5">.env.local</code>{" "}
        en la variable <code className="rounded bg-cream/10 px-1.5 py-0.5">NEXT_PUBLIC_SANITY_PROJECT_ID</code>.
      </>
    ),
  },
  {
    title: "Autoriza el sitio (CORS)",
    body: (
      <>
        En el proyecto ve a <strong>API &rarr; CORS origins</strong> y agrega{" "}
        <code className="rounded bg-cream/10 px-1.5 py-0.5">http://localhost:3000</code>{" "}
        (marca &ldquo;Allow credentials&rdquo;). Agrega también tu dominio final
        cuando publiques.
      </>
    ),
  },
  {
    title: "Reinicia el servidor",
    body: (
      <>
        Guarda los cambios y vuelve a correr{" "}
        <code className="rounded bg-cream/10 px-1.5 py-0.5">npm run dev</code>.
        Recarga esta página y verás el panel para editar contenido.
      </>
    ),
  },
];

export function StudioSetupNotice() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-petrol px-5 py-16">
      <div className="w-full max-w-2xl">
        <Monogram tone="light" className="text-3xl" />
        <h1 className="heading-xl mt-6 text-3xl text-cream sm:text-4xl">
          Configura el panel de administración
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-cream/80">
          El panel de contenido (Sanity) todavía no está conectado. Sigue estos
          pasos una sola vez para activarlo. Mientras tanto, el sitio funciona con
          contenido de ejemplo.
        </p>

        <ol className="mt-10 space-y-6">
          {steps.map((step, index) => (
            <li key={index} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-display text-sm font-black text-petrol">
                {index + 1}
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-cream">
                  {step.title}
                </h2>
                <p className="mt-1 leading-relaxed text-cream/75">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 border-t border-cream/10 pt-6 text-sm text-cream/60">
          Encuentra las instrucciones completas en el archivo{" "}
          <code className="rounded bg-cream/10 px-1.5 py-0.5">README.md</code>.
        </p>
      </div>
    </div>
  );
}
