"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "@/lib/clsx";

export interface NavDropdownItem {
  href: string;
  label: string;
}

interface NavDropdownProps {
  label: string;
  items: NavDropdownItem[];
  className?: string;
}

export function NavDropdown({ label, items, className }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const active = items.some((item) => pathname.startsWith(item.href));

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={clsx("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        className={clsx(
          "flex items-center gap-1 font-display text-sm font-semibold uppercase tracking-wide transition-colors",
          active ? "text-cream" : "text-cream/70 hover:text-cream"
        )}
      >
        {label}
        <svg
          className={clsx("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 min-w-[12rem] overflow-hidden rounded-xl bg-petrol-dark py-1 shadow-lg ring-1 ring-cream/10">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={clsx(
                "block px-4 py-2.5 font-display text-sm font-semibold uppercase tracking-wide transition-colors",
                pathname.startsWith(item.href)
                  ? "bg-cream/10 text-cream"
                  : "text-cream/70 hover:bg-cream/5 hover:text-cream"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export const siguientePasoLinks: NavDropdownItem[] = [
  { href: "/ministerios", label: "Ministerios" },
  { href: "/grupos-pequenos", label: "Grupos Pequeños" },
];

export function MobileNavSection({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: NavDropdownItem[];
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const active = items.some((item) => pathname.startsWith(item.href));

  return (
    <div>
      <p
        className={clsx(
          "px-3 py-2 font-display text-xs font-bold uppercase tracking-widest",
          active ? "text-cream" : "text-cream/50"
        )}
      >
        {label}
      </p>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={clsx(
            "block rounded-lg py-2.5 pl-6 pr-3 font-display text-sm font-semibold uppercase tracking-wide transition-colors",
            pathname.startsWith(item.href)
              ? "text-cream"
              : "text-cream/80 hover:bg-cream/10 hover:text-cream"
          )}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
