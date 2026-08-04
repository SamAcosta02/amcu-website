import type { StructureResolver } from "sanity/structure";

const singletons = ["siteSettings", "aboutPage", "visitInfo"];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      S.listItem()
        .title("Configuración del sitio")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.listItem()
        .title("Página: Nosotros")
        .id("aboutPage")
        .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
      S.listItem()
        .title("Página: Visítanos")
        .id("visitInfo")
        .child(S.document().schemaType("visitInfo").documentId("visitInfo")),
      S.divider(),
      S.documentTypeListItem("ministry").title("Ministerios"),
      S.documentTypeListItem("smallGroup").title("Grupos Pequeños"),
      S.documentTypeListItem("sermon").title("Prédicas"),
      S.documentTypeListItem("post").title("Eventos / Noticias"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          ![...singletons, "ministry", "smallGroup", "sermon", "post"].includes(
            item.getId() ?? ""
          )
      ),
    ]);
