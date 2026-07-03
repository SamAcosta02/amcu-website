import type { AccentColor } from "@/data/types";

interface AccentStyle {
  bg: string;
  text: string;
  ring: string;
  softBg: string;
}

export const accentStyles: Record<AccentColor, AccentStyle> = {
  royal: { bg: "bg-royal", text: "text-royal", ring: "ring-royal", softBg: "bg-royal/10" },
  navy: { bg: "bg-navy", text: "text-navy", ring: "ring-navy", softBg: "bg-navy/10" },
  leaf: { bg: "bg-leaf", text: "text-leaf", ring: "ring-leaf", softBg: "bg-leaf/10" },
  gold: { bg: "bg-gold", text: "text-gold", ring: "ring-gold", softBg: "bg-gold/10" },
  petrol: { bg: "bg-petrol", text: "text-petrol", ring: "ring-petrol", softBg: "bg-petrol/10" },
  steel: { bg: "bg-steel", text: "text-steel", ring: "ring-steel", softBg: "bg-steel/10" },
};

export function getAccent(accent?: AccentColor): AccentStyle {
  return accentStyles[accent ?? "royal"];
}
