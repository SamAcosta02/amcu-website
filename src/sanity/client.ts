import { createClient } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

type Client = ReturnType<typeof createClient>;

/**
 * Token de solo lectura (opcional). Solo se necesita si el dataset es privado.
 * Nunca lleva el prefijo NEXT_PUBLIC_ para que se quede en el servidor.
 */
const token = process.env.SANITY_API_READ_TOKEN;

const isProduction = process.env.NODE_ENV === "production";

/**
 * El cliente es null cuando todavía no se configura Sanity.
 * Las funciones de obtención de datos detectan esto y usan el contenido de ejemplo.
 */
export const client: Client | null = isSanityConfigured
  ? createClient({
      projectId: projectId!,
      dataset: dataset!,
      apiVersion,
      // En desarrollo evitamos el CDN para ver los cambios al instante.
      useCdn: isProduction && !token,
      perspective: "published",
      token: token || undefined,
    })
  : null;
