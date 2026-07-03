import { defineField, defineType } from "sanity";

export const visitInfo = defineType({
  name: "visitInfo",
  title: "Página: Visítanos",
  type: "document",
  fields: [
    defineField({ name: "address", title: "Dirección", type: "string" }),
    defineField({
      name: "mapEmbedUrl",
      title: "URL para insertar el mapa (Google Maps embed)",
      type: "url",
      description:
        "En Google Maps: Compartir > Insertar un mapa > copia el enlace del atributo src del iframe.",
    }),
    defineField({
      name: "mapLinkUrl",
      title: "Enlace a Google Maps (para 'Cómo llegar')",
      type: "url",
    }),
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
          preview: { select: { title: "label", subtitle: "day" } },
        },
      ],
    }),
    defineField({
      name: "whatToExpect",
      title: "Qué esperar",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Título", type: "string" },
            { name: "description", title: "Descripción", type: "text", rows: 2 },
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),
    defineField({
      name: "parkingInfo",
      title: "Información de estacionamiento",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    prepare: () => ({ title: "Página: Visítanos" }),
  },
});
