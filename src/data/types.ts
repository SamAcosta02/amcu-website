export type VideoType = "youtube" | "facebook";

export type AccentColor = "royal" | "navy" | "leaf" | "gold" | "petrol" | "steel";

export interface ServiceTime {
  label: string;
  day: string;
  time: string;
}

export interface Sermon {
  _id: string;
  title: string;
  date: string;
  speaker?: string;
  scripture?: string;
  series?: string;
  description?: string;
  videoType: VideoType;
  videoUrl: string;
  thumbnailUrl?: string;
}

export interface Post {
  _id: string;
  title: string;
  date: string;
  endDate?: string;
  type: "evento" | "noticia";
  location?: string;
  excerpt?: string;
  body?: string;
  imageUrl?: string;
  accent?: AccentColor;
}

export interface Ministry {
  _id: string;
  name: string;
  description: string;
  schedule?: string;
  leader?: string;
  ageGroup?: string;
  accent?: AccentColor;
  imageUrl?: string;
}

export type SmallGroupType = "matrimonios" | "mujeres";
export type SmallGroupFormat = "presencial" | "online";

export interface SmallGroup {
  _id: string;
  name: string;
  type: SmallGroupType;
  leaders: string;
  schedule: string;
  format: SmallGroupFormat;
  description?: string;
  leaderEmail: string;
  order?: number;
}

export interface SiteSettings {
  name: string;
  shortName: string;
  tagline?: string;
  heroVideoUrl?: string;
  heroPosterUrl?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  email?: string;
  phone?: string;
  address?: string;
  serviceTimes: ServiceTime[];
}

export interface Belief {
  title: string;
  description: string;
}

export interface Pastor {
  name: string;
  role?: string;
  bio?: string;
  imageUrl?: string;
}

export interface AboutPage {
  mission: string;
  story: string;
  values: Belief[];
  beliefs: Belief[];
  pastors: Pastor[];
}

export interface ExpectationItem {
  title: string;
  description: string;
}

export interface VisitInfo {
  address: string;
  mapEmbedUrl?: string;
  mapLinkUrl?: string;
  serviceTimes: ServiceTime[];
  whatToExpect: ExpectationItem[];
  parkingInfo?: string;
}
