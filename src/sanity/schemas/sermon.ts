import { defineField, defineType } from "sanity";

export const sermon = defineType({
  name: "sermon",
  title: "Prédica",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Fecha",
      type: "date",
      validation: (rule) => rule.required(),
      options: { dateFormat: "DD/MM/YYYY" },
    }),
    defineField({ name: "speaker", title: "Predicador", type: "string" }),
    defineField({ name: "scripture", title: "Pasaje bíblico", type: "string" }),
    defineField({ name: "series", title: "Serie", type: "string" }),
    defineField({
      name: "videoType",
      title: "Plataforma del video",
      type: "string",
      options: {
        list: [
          { title: "YouTube", value: "youtube" },
          { title: "Facebook", value: "facebook" },
        ],
        layout: "radio",
      },
      initialValue: "youtube",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "Enlace del video",
      type: "url",
      description: "Pega el enlace completo del video de YouTube o Facebook.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "thumbnail",
      title: "Miniatura (opcional)",
      type: "image",
      options: { hotspot: true },
      description: "Si lo dejas vacío, se usa la miniatura del video.",
    }),
  ],
  orderings: [
    {
      title: "Más recientes",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "speaker", media: "thumbnail" },
  },
});
