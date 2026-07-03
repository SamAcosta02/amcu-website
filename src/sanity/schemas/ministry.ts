import { defineField, defineType } from "sanity";

const accentOptions = [
  { title: "Azul (royal)", value: "royal" },
  { title: "Azul marino (navy)", value: "navy" },
  { title: "Verde (leaf)", value: "leaf" },
  { title: "Amarillo (gold)", value: "gold" },
  { title: "Petróleo (petrol)", value: "petrol" },
  { title: "Acero (steel)", value: "steel" },
];

export const ministry = defineType({
  name: "ministry",
  title: "Ministerio",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "schedule", title: "Horario", type: "string" }),
    defineField({ name: "leader", title: "Líder", type: "string" }),
    defineField({ name: "ageGroup", title: "Dirigido a", type: "string" }),
    defineField({
      name: "accent",
      title: "Color de acento",
      type: "string",
      options: { list: accentOptions },
      initialValue: "royal",
    }),
    defineField({
      name: "image",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      description: "Número para ordenar los ministerios (menor primero).",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "schedule", media: "image" },
  },
});
