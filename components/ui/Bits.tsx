"use client";

import { useI18n } from "@/i18n";
import type { Img } from "@/data/images";
import Image from "next/image";

/** Small "sample" marker so reviewers do not mistake placeholder figures for real data. */
export function SampleTag({ dark = false, label }: { dark?: boolean; label?: string }) {
  const { t } = useI18n();
  return (
    <span className={`align-middle text-[11px] font-medium lowercase leading-none tracking-normal ${dark ? "text-white/50" : "text-ink-400"}`}>
      {label ?? t.common.sample}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
  center = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  dark?: boolean;
  center?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>}
      <h2 className={`h-section ${eyebrow ? "mt-3" : ""} ${dark ? "text-white" : "text-forest-900"}`}>{title}</h2>
      {sub && <p className={`mt-5 text-base leading-relaxed text-pretty ${center ? "mx-auto max-w-xl" : "max-w-2xl"} ${dark ? "text-white/70" : "text-ink-600"}`}>{sub}</p>}
      {children}
    </div>
  );
}

/** Hero at the top of inner pages: large headline, optional photo. */
export function PageHero({
  eyebrow,
  title,
  sub,
  image,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  image?: Img;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  // With a photo: headline and text on white, then one wide photo underneath.
  if (image && !aside) {
    return (
      <section className="pt-10 sm:pt-14">
        <div className="container-page">
          <div className="rise grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="h-display mt-3 text-ink-950">{title}</h1>
            </div>
            <div className="lg:pb-2">
              {sub && <p className="max-w-lg text-lg leading-relaxed text-ink-600 text-pretty">{sub}</p>}
              {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
            </div>
          </div>
          <div className="rise relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand-200 sm:mt-12 sm:aspect-[21/9]" style={{ animationDelay: "120ms" }}>
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="hero-photo object-cover" style={{ objectPosition: image.position }} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className={`container-page grid gap-12 py-14 sm:py-20 ${aside ? "lg:grid-cols-[1.1fr_1fr] lg:items-center" : ""}`}>
        <div className="rise max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h-display mt-3 text-forest-900">{title}</h1>
          {sub && <p className="mt-6 max-w-2xl leading-relaxed text-ink-600 text-pretty">{sub}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}
