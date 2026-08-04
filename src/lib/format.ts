const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function formatDateEs(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const day = date.getUTCDate();
  const month = MONTHS[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${day} de ${month}, ${year}`;
}

/**
 * Formatea un rango de fechas en español, colapsando el mes/año compartido.
 * Ej.: "20 – 27 de junio, 2026" · "28 de junio – 3 de julio, 2026".
 * Si no hay fecha de fin (o es igual), devuelve una sola fecha.
 */
export function formatDateRangeEs(start: string, end?: string): string {
  if (!end || end === start) return formatDateEs(start);

  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
    return formatDateEs(start);
  }

  const sameYear = s.getUTCFullYear() === e.getUTCFullYear();
  const sameMonth = sameYear && s.getUTCMonth() === e.getUTCMonth();

  if (sameMonth) {
    return `${s.getUTCDate()} – ${e.getUTCDate()} de ${MONTHS[e.getUTCMonth()]}, ${e.getUTCFullYear()}`;
  }
  if (sameYear) {
    return `${s.getUTCDate()} de ${MONTHS[s.getUTCMonth()]} – ${e.getUTCDate()} de ${MONTHS[e.getUTCMonth()]}, ${e.getUTCFullYear()}`;
  }
  return `${formatDateEs(start)} – ${formatDateEs(end)}`;
}
