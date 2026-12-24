import type { LucideIcon } from "lucide-react";

import { LogoMark } from "./Logo";

/**
 * Hub-and-spoke diagram of the proposed network.
 * Pass up to six participants; they are placed evenly around the AVENOR hub.
 */
export function NetworkDiagram({
  participants,
}: {
  participants: { title: string; icon: LucideIcon }[];
}) {
  const count = participants.length;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="36" className="fill-none stroke-navy/15" strokeWidth="0.3" />
        <circle
          cx="50"
          cy="50"
          r="24"
          className="fill-none stroke-teal/40"
          strokeWidth="0.3"
          strokeDasharray="1 1.6"
        />
        {participants.map((participant, index) => {
          const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={participant.title}
              x1="50"
              y1="50"
              x2={50 + Math.cos(angle) * 36}
              y2={50 + Math.sin(angle) * 36}
              className="animate-dash stroke-teal"
              strokeWidth="0.4"
              strokeDasharray="1.2 1.6"
            />
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-navy text-white shadow-lift ring-4 ring-white">
        <LogoMark onDark className="h-7 w-7 sm:h-9 sm:w-9" />
        <span className="mt-1 font-display text-[0.6rem] font-extrabold tracking-[0.2em] sm:text-xs">
          AVENOR
        </span>
      </div>

      {participants.map((participant, index) => {
        const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
        const Icon = participant.icon;
        return (
          <div
            key={participant.title}
            className="absolute flex w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
            style={{
              left: `${(50 + Math.cos(angle) * 36).toFixed(2)}%`,
              top: `${(50 + Math.sin(angle) * 36).toFixed(2)}%`,
            }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-teal/40 bg-white text-teal shadow-card sm:h-14 sm:w-14">
              <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
            </span>
            <span className="mt-2 rounded-sm bg-white/90 px-1 font-display text-[0.62rem] font-semibold leading-tight text-navy sm:text-sm">
              {participant.title}
            </span>
          </div>
        );
      })}
    </div>
  );
}
