import type { Post } from "@/data/types";

/**
 * Un evento/noticia se considera "vencido" cuando su fecha de fin (o su única
 * fecha, si no hay rango) quedó al menos 1 día en el pasado.
 *
 * La comparación se hace por día calendario (UTC), así que un evento se sigue
 * mostrando durante todo su día; deja de mostrarse cuando ya tiene 1 día de
 * antigüedad.
 */
export function isPastEvent(post: Post, now: Date = new Date()): boolean {
  const endStr = post.endDate || post.date;
  const end = new Date(endStr);
  // Si la fecha no se puede interpretar, no lo ocultamos.
  if (Number.isNaN(end.getTime())) return false;

  const endDay = Date.UTC(
    end.getUTCFullYear(),
    end.getUTCMonth(),
    end.getUTCDate()
  );
  const todayDay = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );

  return endDay < todayDay;
}

/** Devuelve solo los posts vigentes (no vencidos). */
export function upcomingPosts(posts: Post[], now: Date = new Date()): Post[] {
  return posts.filter((post) => !isPastEvent(post, now));
}
