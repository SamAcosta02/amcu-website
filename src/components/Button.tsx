import Link from "next/link";
import { clsx } from "@/lib/clsx";

type Variant = "primary" | "outline" | "light" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold uppercase tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const variants: Record<Variant, string> = {
  primary:
    "bg-petrol text-cream hover:bg-petrol-dark focus-visible:ring-petrol",
  outline:
    "border-2 border-petrol text-petrol hover:bg-petrol hover:text-cream focus-visible:ring-petrol",
  light:
    "bg-cream text-petrol hover:bg-white focus-visible:ring-cream",
  ghost:
    "border-2 border-cream/40 text-cream hover:bg-cream/10 focus-visible:ring-cream",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const classes = clsx(base, variants[variant], className);
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
