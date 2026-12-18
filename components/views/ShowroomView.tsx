"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useI18n } from "@/i18n";
import { site } from "@/data/site";
import { images } from "@/data/images";
import { Photo } from "@/components/ui/Photo";
import { PageHero, SectionHeading } from "@/components/ui/Bits";

const photos = [images.showroom, images.products, images.warehouse, images.receiving, images.kigali];

/** Stylised street-grid stand-in for an embedded map. */
function MapPlaceholder({ note, label }: { note: string; label: string }) {
  return (
    <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-[#F1F1F3]">
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-20 250 C80 210 120 260 210 220 S340 150 430 170" fill="none" stroke="#fff" strokeWidth="18" />
        <path d="M-20 90 C60 110 140 60 220 90 S360 60 430 40" fill="none" stroke="#fff" strokeWidth="12" />
        <path d="M120 -20 C140 80 90 160 130 340" fill="none" stroke="#fff" strokeWidth="12" />
        <path d="M290 -20 C270 90 320 200 280 340" fill="none" stroke="#fff" strokeWidth="10" />
        <path d="M-20 170 L430 130" fill="none" stroke="#fff" strokeWidth="6" />
        <path d="M200 -20 L215 340" fill="none" stroke="#fff" strokeWidth="6" />
        <path d="M30 20 h60 v40 h-60z M150 120 h40 v50 h-40z M320 210 h50 v60 h-50z M230 30 h40 v30 h-40z" fill="#DDDDE0" />
      </svg>
      <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-full text-center">
        <span className="whitespace-nowrap rounded-full bg-ink-950 px-4 py-2 text-xs font-semibold text-white">{label}</span>
        <MapPin className="mx-auto mt-1 h-9 w-9 fill-brand-500 text-white" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <p className="absolute bottom-4 left-5 text-xs text-ink-500">{note}</p>
    </div>
  );
}

export function ShowroomView() {
  const { t, loc } = useI18n();
  const s = t.showroom;

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} sub={s.sub} image={images.warehouse}>
        <Link href="/buyers#visit" className="btn btn-primary">
          {s.book}
        </Link>
        <a href="#location" className="btn btn-outline">
          {s.location.title}
        </a>
      </PageHero>

      {/* See, touch, test, buy */}
      <section className="section">
        <div className="container-page">
          <SectionHeading title={s.do.title} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.do.items.map((item, i) => (
              <div key={item.title} className={`flex min-h-[15rem] flex-col justify-between rounded-[1.75rem] p-7 ${i === 0 ? "bg-brand-500 text-white" : "bg-sand-100"}`}>
                <span className={`font-mono text-sm ${i === 0 ? "text-white/80" : "text-brand-600"}`}>0{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? "text-white/90" : "text-ink-600"}`}>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <SectionHeading title={s.facility.title} />
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink-200 pt-10 lg:grid-cols-4">
            {s.facility.items.map((f) => (
              <div key={f.label}>
                <dd className="font-display text-2xl font-bold text-ink-950 sm:text-3xl">{f.value}</dd>
                <dt className="mt-2 text-[15px] text-ink-600">{f.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-ink-400">{t.common.sampleData}</p>
          <div className="mt-10 grid auto-rows-[12rem] gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[14rem]">
            {s.photos.map((p, i) => (
              <Photo key={p.caption} image={photos[i]} caption={p.caption} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : i === 4 ? "lg:col-span-2" : ""} />
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-400">{t.home.gallery.note}</p>
        </div>
      </section>

      {/* Location & hours */}
      <section id="location" className="pb-20 sm:pb-28">
        <div className="container-page">
          <SectionHeading title={s.location.title} />
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <MapPlaceholder note={s.location.mapNote} label={`${site.name} · Kigali`} />
            <div>
              <h3 className="text-sm font-medium text-ink-500">{s.location.address}</h3>
              <p className="mt-2 text-lg font-semibold leading-snug text-ink-950">{loc(site.offices.kigali.address)}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.location.directions}</p>

              <h3 className="mt-10 text-sm font-medium text-ink-500">{s.location.hours}</h3>
              <dl className="mt-2 border-t border-ink-200">
                {site.showroomHours.map((h) => (
                  <div key={h.days.en} className="flex items-center justify-between gap-4 border-b border-ink-200 py-3.5">
                    <dt className="text-ink-700">{loc(h.days)}</dt>
                    <dd className="font-semibold tabular-nums text-ink-950">{loc(h.hours)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturer tour CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="flex flex-col gap-8 rounded-[2rem] bg-forest-900 p-8 text-white sm:p-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="h-section">{s.forManufacturers.title}</h2>
              <p className="mt-4 text-white/75">{s.forManufacturers.body}</p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              {s.forManufacturers.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
