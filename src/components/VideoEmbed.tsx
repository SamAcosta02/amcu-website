import type { VideoType } from "@/data/types";

export function getYouTubeId(url: string): string | null {
  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/live\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getThumbnail(
  videoType: VideoType,
  url: string,
  fallback?: string
): string | undefined {
  if (fallback) return fallback;
  if (videoType === "youtube") {
    const id = getYouTubeId(url);
    if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  return undefined;
}

function getEmbedUrl(videoType: VideoType, url: string): string | null {
  if (videoType === "youtube") {
    const id = getYouTubeId(url);
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    url
  )}&show_text=false`;
}

export function VideoEmbed({
  videoType,
  url,
  title,
}: {
  videoType: VideoType;
  url: string;
  title: string;
}) {
  const embedUrl = getEmbedUrl(videoType, url);

  if (!embedUrl) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl bg-steel/10 text-center text-sm text-steel">
        Video no disponible.{" "}
        <a href={url} className="ml-1 underline" target="_blank" rel="noopener noreferrer">
          Ver enlace
        </a>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-petrol shadow-lg">
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
