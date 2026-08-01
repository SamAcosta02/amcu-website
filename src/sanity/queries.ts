import { groq } from "next-sanity";

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    name,
    shortName,
    tagline,
    instagram,
    facebook,
    youtube,
    email,
    phone,
    address,
    serviceTimes[]{ label, day, time }
  }
`;

export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0]{
    mission,
    story,
    values[]{ title, description },
    beliefs[]{ title, description }
  }
`;

export const ministriesQuery = groq`
  *[_type == "ministry"] | order(order asc, name asc){
    "_id": _id,
    name,
    description,
    schedule,
    leader,
    ageGroup,
    accent,
    "imageUrl": image.asset->url
  }
`;

export const sermonsQuery = groq`
  *[_type == "sermon"] | order(date desc){
    "_id": _id,
    title,
    date,
    speaker,
    scripture,
    series,
    description,
    videoType,
    videoUrl,
    "thumbnailUrl": thumbnail.asset->url
  }
`;

export const postsQuery = groq`
  *[_type == "post"] | order(date desc){
    "_id": _id,
    title,
    date,
    type,
    location,
    excerpt,
    body,
    accent,
    "imageUrl": image.asset->url
  }
`;

export const smallGroupsQuery = groq`
  *[_type == "smallGroup" && active != false] | order(order asc, name asc){
    "_id": _id,
    name,
    type,
    leaders,
    schedule,
    format,
    description,
    leaderEmail,
    order
  }
`;

export const smallGroupByIdQuery = groq`
  *[_type == "smallGroup" && _id == $id && active != false][0]{
    "_id": _id,
    name,
    type,
    leaders,
    schedule,
    format,
    description,
    leaderEmail
  }
`;

export const visitInfoQuery = groq`
  *[_type == "visitInfo"][0]{
    address,
    mapEmbedUrl,
    mapLinkUrl,
    serviceTimes[]{ label, day, time },
    whatToExpect[]{ title, description },
    parkingInfo
  }
`;
