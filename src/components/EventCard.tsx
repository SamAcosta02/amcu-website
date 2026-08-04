import type { Post } from "@/data/types";
import { formatDateRangeEs } from "@/lib/format";
import { getAccent } from "@/lib/accents";
import { CalendarIcon, LocationIcon } from "./icons";
import { clsx } from "@/lib/clsx";

export function EventCard({ post }: { post: Post }) {
  const accent = getAccent(post.accent);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-petrol/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className={clsx("relative h-40 overflow-hidden", accent.bg)}>
        {post.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.imageUrl}
            alt={post.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <CalendarIcon className="h-14 w-14 text-cream/70" />
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-wide text-petrol">
          {post.type === "evento" ? "Evento" : "Noticia"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-tight text-petrol">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 text-sm leading-relaxed text-steel">{post.excerpt}</p>
        )}
        <div className="mt-4 space-y-1.5 pt-3 text-sm text-steel/80">
          <p className="flex items-center gap-2">
            <CalendarIcon className={clsx("h-4 w-4", accent.text)} />
            {formatDateRangeEs(post.date, post.endDate)}
          </p>
          {post.location && (
            <p className="flex items-center gap-2">
              <LocationIcon className={clsx("h-4 w-4", accent.text)} />
              {post.location}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
