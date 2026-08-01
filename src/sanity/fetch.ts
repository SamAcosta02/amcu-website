import type {
  AboutPage,
  Ministry,
  Post,
  Sermon,
  SiteSettings,
  SmallGroup,
  VisitInfo,
} from "@/data/types";
import {
  seedAboutPage,
  seedMinistries,
  seedPosts,
  seedSermons,
  seedSiteSettings,
  seedSmallGroups,
  seedVisitInfo,
} from "@/data/seed";
import { client } from "./client";
import {
  aboutPageQuery,
  ministriesQuery,
  postsQuery,
  sermonsQuery,
  siteSettingsQuery,
  smallGroupByIdQuery,
  smallGroupsQuery,
  visitInfoQuery,
} from "./queries";

const REVALIDATE = 60;
const isDev = process.env.NODE_ENV !== "production";

async function load<T>(query: string, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    // En desarrollo no cacheamos para ver los cambios del CMS al instante.
    // En producción usamos ISR (revalida cada 60s).
    const data = await client.fetch<T>(
      query,
      {},
      isDev ? { cache: "no-store" } : { next: { revalidate: REVALIDATE } }
    );
    if (data === null || data === undefined) return fallback;
    if (Array.isArray(data) && data.length === 0) return fallback;
    return data;
  } catch (error) {
    console.error("Error al consultar Sanity, usando contenido de ejemplo:", error);
    return fallback;
  }
}

export function getSiteSettings(): Promise<SiteSettings> {
  return load<SiteSettings>(siteSettingsQuery, seedSiteSettings);
}

export function getAboutPage(): Promise<AboutPage> {
  return load<AboutPage>(aboutPageQuery, seedAboutPage);
}

export function getMinistries(): Promise<Ministry[]> {
  return load<Ministry[]>(ministriesQuery, seedMinistries);
}

export function getSermons(): Promise<Sermon[]> {
  return load<Sermon[]>(sermonsQuery, seedSermons);
}

export function getPosts(): Promise<Post[]> {
  return load<Post[]>(postsQuery, seedPosts);
}

export function getVisitInfo(): Promise<VisitInfo> {
  return load<VisitInfo>(visitInfoQuery, seedVisitInfo);
}

export function getSmallGroups(): Promise<SmallGroup[]> {
  return load<SmallGroup[]>(smallGroupsQuery, seedSmallGroups);
}

export async function getSmallGroupById(id: string): Promise<SmallGroup | null> {
  if (!client) {
    return seedSmallGroups.find((g) => g._id === id) ?? null;
  }
  try {
    const data = await client.fetch<SmallGroup | null>(
      smallGroupByIdQuery,
      { id },
      isDev ? { cache: "no-store" } : { next: { revalidate: REVALIDATE } }
    );
    return data ?? null;
  } catch (error) {
    console.error("Error al consultar grupo pequeño:", error);
    return seedSmallGroups.find((g) => g._id === id) ?? null;
  }
}
