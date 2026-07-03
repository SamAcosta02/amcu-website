import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";
import { StudioSetupNotice } from "./StudioSetupNotice";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return <StudioSetupNotice />;
  }
  return <NextStudio config={config} />;
}
