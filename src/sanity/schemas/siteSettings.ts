import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuración del sitio",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre de la iglesia",
      type: "string",
      validation: (rule) => rule.required(),
      initialValue: "Amistad Cumbres",
    }),
    defineField({
      name: "shortName",
      title: "Nombre corto / siglas",
      type: "string",
      initialValue: "AMCU",
    }),
    defineField({
      name: "tagline",
      title: "Frase principal",
      type: "string",
      description: "Una frase corta que describe a la iglesia.",
    }),
    defineField({
      name: "heroVideo",
      title: "Video de fondo del hero",
      type: "file",
      description:
        "Video corto en bucle (MP4 recomendado, sin audio) para el fondo del hero. Si se deja vacío, se usa la imagen de respaldo o el degradado de marca.",
      options: { accept: "video/mp4,video/webm" },
    }),
    defineField({
      name: "heroPoster",
      title: "Imagen de respaldo del hero (poster)",
      type: "image",
      description:
        "Se muestra mientras carga el video o si no hay video configurado.",
      options: { hotspot: true },
    }),
    defineField({ name: "instagram", title: "Instagram (URL)", type: "url" }),
    defineField({ name: "facebook", title: "Facebook (URL)", type: "url" }),
    defineField({ name: "youtube", title: "YouTube (URL)", type: "url" }),
    defineField({ name: "email", title: "Correo de contacto", type: "string" }),
    defineField({ name: "phone", title: "Teléfono", type: "string" }),
    defineField({ name: "address", title: "Dirección", type: "string" }),
    defineField({
      name: "serviceTimes",
      title: "Horarios de reuniones",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Nombre", type: "string" },
            { name: "day", title: "Día", type: "string" },
            { name: "time", title: "Hora", type: "string" },
          ],
          preview: {
            select: { title: "label", subtitle: "day" },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Configuración del sitio" }),
  },
});
