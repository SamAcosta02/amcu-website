import { defineField, defineType } from "sanity";

const accentOptions = [
  { title: "Azul (royal)", value: "royal" },
  { title: "Azul marino (navy)", value: "navy" },
  { title: "Verde (leaf)", value: "leaf" },
  { title: "Amarillo (gold)", value: "gold" },
  { title: "Petróleo (petrol)", value: "petrol" },
  { title: "Acero (steel)", value: "steel" },
];

export const post = defineType({
  name: "post",
  title: "Evento / Noticia",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "type",
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { title: "Evento", value: "evento" },
          { title: "Noticia", value: "noticia" },
        ],
        layout: "radio",
      },
      initialValue: "evento",
    }),
    defineField({
      name: "date",
      title: "Fecha",
      type: "date",
      validation: (rule) => rule.required(),
      options: { dateFormat: "DD/MM/YYYY" },
    }),
    defineField({ name: "location", title: "Lugar", type: "string" }),
    defineField({
      name: "excerpt",
      title: "Resumen corto",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "body",
      title: "Contenido",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "image",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "accent",
      title: "Color de acento",
      type: "string",
      options: { list: accentOptions },
      initialValue: "royal",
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
    select: { title: "title", subtitle: "type", media: "image" },
  },
});
