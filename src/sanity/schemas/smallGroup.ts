import { defineField, defineType } from "sanity";

export const smallGroup = defineType({
  name: "smallGroup",
  title: "Grupo Pequeño",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "type",
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { title: "Matrimonios", value: "matrimonios" },
          { title: "Mujeres", value: "mujeres" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "leaders",
      title: "Líder(es)",
      type: "string",
      description: 'Nombres de los líderes, ej. "Juan y María Pérez"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "schedule",
      title: "Horario",
      type: "string",
      description: 'Ej. "Viernes 8:00 PM"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "format",
      title: "Formato",
      type: "string",
      options: {
        list: [
          { title: "Presencial", value: "presencial" },
          { title: "Online", value: "online" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "leaderEmail",
      title: "Correo del líder",
      type: "string",
      description: "A este correo se enviarán las solicitudes de unirse al grupo.",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      description: "Número para ordenar en el directorio (menor primero).",
    }),
    defineField({
      name: "active",
      title: "Activo",
      type: "boolean",
      description: "Desactiva para ocultar el grupo del directorio.",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "type", schedule: "schedule" },
    prepare({ title, subtitle, schedule }) {
      const typeLabels: Record<string, string> = {
        matrimonios: "Matrimonios",
        mujeres: "Mujeres",
      };
      return {
        title,
        subtitle: [typeLabels[subtitle] ?? subtitle, schedule].filter(Boolean).join(" · "),
      };
    },
  },
});
