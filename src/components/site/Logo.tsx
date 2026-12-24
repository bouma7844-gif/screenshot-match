import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/** The AVENOR symbol: an open "A" bridged by a teal connection and a gold node. */
export function LogoMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-9 w-9", className)}>
      <path
        d="M5 35 20 5l15 30"
        fill="none"
        strokeWidth="4.6"
        strokeLinecap="square"
        className={onDark ? "stroke-white" : "stroke-navy"}
      />
      <path
        d="M11.5 28c5-5.2 12-5.2 17 0"
        fill="none"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="stroke-teal"
      />
      <circle cx="20" cy="24.1" r="2.6" className="fill-gold" />
    </svg>
  );
}

/** Full logo: symbol, wordmark and descriptor line. */
export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark onDark={onDark} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold uppercase tracking-[0.2em]",
            onDark ? "text-white" : "text-navy",
          )}
        >
          {site.name}
        </span>
        <span
          className={cn(
            "mt-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.26em]",
            onDark ? "text-white/60" : "text-teal",
          )}
        >
          {site.descriptor}
        </span>
      </span>
    </span>
  );
}
