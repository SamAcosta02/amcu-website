import Link from "next/link";
import { Container } from "./Container";
import { Wordmark, Monogram } from "./Logo";
import { getSiteSettings } from "@/sanity/fetch";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./icons";

const navLinks = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/predicas", label: "Prédicas" },
  { href: "/ministerios", label: "Ministerios" },
  { href: "/grupos-pequenos", label: "Grupos Pequeños" },
  { href: "/visita", label: "Visítanos" },
];

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="bg-petrol-dark text-cream">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Monogram tone="light" className="text-2xl" />
            <Wordmark tone="light" className="mt-5 block text-3xl" />
            {settings.tagline && (
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
                {settings.tagline}
              </p>
            )}
            <div className="mt-6 flex gap-3">
              {settings.instagram && (
                <SocialLink href={settings.instagram} label="Instagram">
                  <InstagramIcon className="h-5 w-5" />
                </SocialLink>
              )}
              {settings.facebook && (
                <SocialLink href={settings.facebook} label="Facebook">
                  <FacebookIcon className="h-5 w-5" />
                </SocialLink>
              )}
              {settings.youtube && (
                <SocialLink href={settings.youtube} label="YouTube">
                  <YoutubeIcon className="h-5 w-5" />
                </SocialLink>
              )}
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-cream/60">Explora</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/80 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-cream/60">Reuniones</h3>
            <ul className="mt-4 space-y-3">
              {settings.serviceTimes.map((service, index) => (
                <li key={index} className="text-sm text-cream/80">
                  <span className="block font-semibold text-cream">
                    {service.day}
                  </span>
                  {service.time}
                </li>
              ))}
            </ul>
            {settings.address && (
              <p className="mt-5 text-sm text-cream/70">{settings.address}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.name}. Todos los derechos
            reservados.
          </p>
          <p>Hecho con fe en Monterrey.</p>
        </div>
      </Container>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-cream hover:bg-cream hover:text-petrol"
    >
      {children}
    </a>
  );
}
