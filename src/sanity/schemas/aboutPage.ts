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
    defineField({
      name: "pastors",
      title: "Pastores",
      description:
        "Pastores fundadores y pastores principales que se muestran en la página Nosotros.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Nombre",
              type: "string",
              validation: (rule) => rule.required(),
            },
            {
              name: "role",
              title: "Rol",
              type: "string",
              description:
                "Ej. \"Pastores fundadores\" o \"Pastores principales\".",
            },
            { name: "bio", title: "Biografía", type: "text", rows: 5 },
            {
              name: "image",
              title: "Foto",
              type: "image",
              options: { hotspot: true },
            },
          ],
          preview: {
            select: { title: "name", subtitle: "role", media: "image" },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Página: Nosotros" }),
  },
});
