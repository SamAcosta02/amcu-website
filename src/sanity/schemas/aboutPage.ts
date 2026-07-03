import { defineField, defineType } from "sanity";

const titleDescriptionItem = {
  type: "object" as const,
  fields: [
    { name: "title", title: "Título", type: "string" },
    { name: "description", title: "Descripción", type: "text", rows: 2 },
  ],
  preview: { select: { title: "title" } },
};

export const aboutPage = defineType({
  name: "aboutPage",
  title: "Página: Nosotros",
  type: "document",
  fields: [
    defineField({
      name: "mission",
      title: "Misión",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "story",
      title: "Nuestra historia",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "values",
      title: "Valores",
      type: "array",
      of: [titleDescriptionItem],
    }),
    defineField({
      name: "beliefs",
      title: "Lo que creemos",
      type: "array",
      of: [titleDescriptionItem],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Página: Nosotros" }),
  },
});
