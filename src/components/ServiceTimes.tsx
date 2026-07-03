import type { ServiceTime } from "@/data/types";
import { ClockIcon } from "./icons";

export function ServiceTimes({
  times,
  tone = "dark",
}: {
  times: ServiceTime[];
  tone?: "light" | "dark";
}) {
  const cardBg = tone === "light" ? "bg-cream/10" : "bg-white";
  const textMain = tone === "light" ? "text-cream" : "text-petrol";
  const textSub = tone === "light" ? "text-cream/70" : "text-steel";

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {times.map((service, index) => (
        <div
          key={index}
          className={`flex items-start gap-4 rounded-2xl p-5 shadow-sm ${cardBg}`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/20 text-petrol">
            <ClockIcon className="h-5 w-5" />
          </span>
          <div>
            <p className={`font-display text-lg font-bold ${textMain}`}>
              {service.day}
            </p>
            <p className={`text-sm ${textSub}`}>{service.time}</p>
            {service.label && (
              <p className={`mt-0.5 text-xs uppercase tracking-wide ${textSub}`}>
                {service.label}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
