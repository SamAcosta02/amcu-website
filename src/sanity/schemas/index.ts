import type { SchemaTypeDefinition } from "sanity";
import { siteSettings } from "./siteSettings";
import { sermon } from "./sermon";
import { post } from "./post";
import { ministry } from "./ministry";
import { smallGroup } from "./smallGroup";
import { aboutPage } from "./aboutPage";
import { visitInfo } from "./visitInfo";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  aboutPage,
  visitInfo,
  ministry,
  smallGroup,
  sermon,
  post,
];
