"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Container } from "./Container";
import { clsx } from "@/lib/clsx";
import {
  NavDropdown,
  MobileNavSection,
  siguientePasoLinks,
} from "./NavDropdown";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/predicas", label: "Prédicas" },
  { href: "/visita", label: "Visítanos" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-petrol/95 backdrop-blur supports-[backdrop-filter]:bg-petrol/85">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" aria-label="Inicio — Amistad Cumbres" onClick={() => setOpen(false)}>
            <Logo tone="light" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.slice(0, 3).map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "font-display text-sm font-semibold uppercase tracking-wide transition-colors",
                    active ? "text-cream" : "text-cream/70 hover:text-cream"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <NavDropdown label="Siguiente paso" items={siguientePasoLinks} />
            {navLinks.slice(3).map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "font-display text-sm font-semibold uppercase tracking-wide transition-colors",
                    active ? "text-cream" : "text-cream/70 hover:text-cream"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-cream md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            <span className="relative flex h-4 w-6 flex-col justify-between">
              <span
                className={clsx(
                  "h-0.5 w-full bg-cream transition-transform",
                  open && "translate-y-[7px] rotate-45"
                )}
              />
              <span
                className={clsx(
                  "h-0.5 w-full bg-cream transition-opacity",
                  open && "opacity-0"
                )}
              />
              <span
                className={clsx(
                  "h-0.5 w-full bg-cream transition-transform",
                  open && "-translate-y-[7px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      <div
        className={clsx(
          "overflow-hidden border-t border-cream/10 bg-petrol transition-[max-height] duration-300 md:hidden",
          open ? "max-h-[28rem]" : "max-h-0"
        )}
      >
        <Container>
          <nav className="flex flex-col gap-1 py-4">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-sm font-semibold uppercase tracking-wide text-cream/80 hover:bg-cream/10 hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
            <MobileNavSection
              label="Siguiente paso"
              items={siguientePasoLinks}
              onNavigate={() => setOpen(false)}
            />
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-sm font-semibold uppercase tracking-wide text-cream/80 hover:bg-cream/10 hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </header>
  );
}
