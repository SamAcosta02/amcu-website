import type { Sermon } from "@/data/types";
import { formatDateEs } from "@/lib/format";
import { getThumbnail } from "./VideoEmbed";
import { PlayIcon } from "./icons";

export function SermonCard({ sermon }: { sermon: Sermon }) {
  const thumbnail = getThumbnail(
    sermon.videoType,
    sermon.videoUrl,
    sermon.thumbnailUrl
  );

  return (
    <a
      href={sermon.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-petrol/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-petrol to-steel">
        {thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnail}
            alt={sermon.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/90 text-petrol shadow-lg transition-transform duration-300 group-hover:scale-110">
            <PlayIcon className="ml-0.5 h-6 w-6" />
          </span>
        </span>
        {sermon.series && (
          <span className="absolute left-3 top-3 rounded-full bg-petrol/90 px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-wide text-cream">
            {sermon.series}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow text-steel">{formatDateEs(sermon.date)}</p>
        <h3 className="mt-2 font-display text-lg font-bold leading-tight text-petrol">
          {sermon.title}
        </h3>
        {sermon.scripture && (
          <p className="mt-1 text-sm font-medium text-steel">{sermon.scripture}</p>
        )}
        {sermon.speaker && (
          <p className="mt-auto pt-3 text-sm text-steel/80">{sermon.speaker}</p>
        )}
      </div>
    </a>
  );
}
