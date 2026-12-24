/**
 * Reusable building blocks shared by every page:
 * section headings, page banners, cards, check lists and call-to-action links.
 */
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Check,
  Dna,
  HeartPulse,
  Microscope,
  Network,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import type { NavLink } from "@/content/site";
import { cn } from "@/lib/utils";

export type Status = "In development" | "Planned" | "Partner exploration";

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]",
        onDark ? "text-gold" : "text-teal",
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  onDark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          "mt-4 text-3xl font-bold leading-[1.12] text-balance sm:text-4xl lg:text-[2.75rem]",
          onDark && "text-white",
        )}
      >
        {title}
      </h2>
      {description ? (
        <div
          className={cn(
            "mt-5 space-y-4 text-lg leading-relaxed",
            onDark ? "text-white/70" : "text-foreground/75",
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}

/** A button that navigates to another page, with a trailing arrow. */
export function CtaLink({
  link,
  variant = "default",
  size = "xl",
  arrow = true,
  className,
}: {
  link: NavLink;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Button asChild variant={variant} size={size} className={cn("group", className)}>
      <Link to={link.to} {...(link.hash ? { hash: link.hash } : {})}>
        {link.label}
        {arrow ? (
          <ArrowRight
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        ) : null}
      </Link>
    </Button>
  );
}

/** Navy banner at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gold" />
      <PageHeroArtwork />
      <div className="container-x relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-3 duration-700 lg:max-w-[58%]">
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] text-balance text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{description}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-4">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

function PageHeroArtwork() {
  const motifs: { icon: LucideIcon; className: string }[] = [
    { icon: HeartPulse, className: "left-[14%] top-[18%] animate-float-gentle" },
    { icon: Dna, className: "left-[38%] top-[48%] animate-float-delayed" },
    { icon: Microscope, className: "right-[18%] top-[20%] animate-float-delayed" },
    { icon: Network, className: "right-[10%] bottom-[14%] animate-float-gentle" },
    { icon: Activity, className: "left-[18%] bottom-[10%] animate-float-delayed" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-[68%] overflow-hidden text-teal/70 opacity-[0.18] lg:w-[48%] lg:opacity-100"
    >
      <div className="absolute -right-20 top-1/2 size-[27rem] -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute right-0 top-1/2 size-[19rem] -translate-y-1/2 rounded-full border border-teal/15 bg-teal/5" />
      <div className="absolute right-16 top-1/2 size-[11rem] -translate-y-1/2 rounded-full border border-white/10" />
      <svg
        viewBox="0 0 520 360"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M80 80 220 170 400 72M220 170l190 120M80 80l45 210m95-120-95 120m275-218-65 218"
          stroke="currentColor"
          strokeOpacity=".22"
          strokeWidth="1.5"
          strokeDasharray="5 8"
        />
        <circle cx="80" cy="80" r="5" fill="#d3ae70" fillOpacity=".7" />
        <circle cx="220" cy="170" r="5" fill="#d3ae70" fillOpacity=".7" />
        <circle cx="400" cy="72" r="5" fill="#d3ae70" fillOpacity=".7" />
        <circle cx="410" cy="290" r="5" fill="#d3ae70" fillOpacity=".7" />
        <circle cx="125" cy="290" r="5" fill="#d3ae70" fillOpacity=".7" />
      </svg>
      {motifs.map(({ icon: Icon, className }) => (
        <span
          key={className}
          className={cn(
            "absolute flex size-14 items-center justify-center rounded-xl border border-white/10 bg-navy/70 text-gold shadow-lg backdrop-blur-sm",
            className,
          )}
        >
          <Icon className="size-6" strokeWidth={1.5} />
        </span>
      ))}
    </div>
  );
}

export function StatusBadge({ status, onDark = false }: { status: Status; onDark?: boolean }) {
  const tone =
    status === "In development"
      ? onDark
        ? "border-teal bg-teal/20 text-white"
        : "border-teal/30 bg-teal/10 text-teal-deep"
      : status === "Planned"
        ? onDark
          ? "border-white/30 text-white/85"
          : "border-navy/20 bg-navy/5 text-navy"
        : onDark
          ? "border-gold/50 text-gold"
          : "border-gold/60 bg-gold/10 text-foreground";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em]",
        tone,
      )}
    >
      {status}
    </span>
  );
}

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-navy text-white",
        className,
      )}
    >
      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
    </span>
  );
}

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  status?: Status;
  points?: string[];
};

export function FeatureCard({ feature, children }: { feature: Feature; children?: ReactNode }) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-border bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift">
      <span
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-0.5 origin-left scale-x-0 bg-teal transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <IconTile icon={feature.icon} />
        {feature.status ? <StatusBadge status={feature.status} /> : null}
      </div>
      <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
      <p className="mt-3 leading-relaxed text-foreground/75">{feature.description}</p>
      {feature.points ? <CheckList items={feature.points} className="mt-5" compact /> : null}
      {children ? <div className="mt-auto pt-7">{children}</div> : null}
    </article>
  );
}

export function CheckList({
  items,
  className,
  compact = false,
  onDark = false,
}: {
  items: string[];
  className?: string;
  compact?: boolean;
  onDark?: boolean;
}) {
  return (
    <ul className={cn(compact ? "space-y-2.5" : "space-y-4", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3",
            compact ? "text-sm" : "text-base",
            onDark ? "text-white/85" : "text-foreground/85",
          )}
        >
          <span
            className={cn(
              "mt-0.5 flex h-5 w-5 items-center justify-center rounded-full",
              onDark ? "bg-gold/20 text-gold" : "bg-teal/10 text-teal",
            )}
          >
            <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Framed photograph with a gold offset rule. */
export function FramedImage({
  src,
  alt,
  className,
  priority = false,
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width: number;
  height: number;
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-lg border border-gold/70 sm:block"
      />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="relative h-full w-full rounded-lg object-cover shadow-lift"
      />
    </div>
  );
}

/** Dark navy closing band with gold accents, used at the bottom of pages. */
export function CtaBand({
  eyebrow = "Partnerships",
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary: NavLink;
  secondary?: NavLink;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/60" />
      <div className="container-x relative py-20 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow onDark>{eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-balance text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{description}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
            <CtaLink link={primary} variant="gold" />
            {secondary ? <CtaLink link={secondary} variant="outlineLight" arrow={false} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small note used wherever planned services are described. */
export function RoadmapNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md border-l-2 border-gold bg-surface px-5 py-4 text-sm leading-relaxed text-foreground/75">
      {children}
    </p>
  );
}
