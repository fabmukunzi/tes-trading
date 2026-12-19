"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useI18n, fmt } from "@/i18n";
import { site } from "@/data/site";
import { images } from "@/data/images";
import { stats } from "@/data/home";
import { SectionHeading } from "@/components/ui/Bits";
import { Accordion } from "@/components/ui/Accordion";
import { EastAfricaMap } from "@/components/diagrams/EastAfricaMap";

export function HomeView() {
  const { t, loc } = useI18n();
  const h = t.home;

  // Parallax: the hero photo scrolls at a third of the page speed.
  const heroPhoto = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (heroPhoto.current && y < window.innerHeight * 1.2) heroPhoto.current.style.transform = `translate3d(0, ${y * 0.33}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const paths = [
    { href: "/manufacturers", copy: h.hero.m, red: true },
    { href: "/buyers", copy: h.hero.b, red: false },
  ];

  return (
    <>
      {/* ───────── Hero: full-bleed photo under the glass header ───────── */}
      <section className="relative isolate -mt-[84px] flex min-h-[100svh] flex-col justify-center overflow-hidden bg-forest-950 text-white">
        <div ref={heroPhoto} className="absolute inset-0 -z-20 will-change-transform">
          <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" className="hero-photo object-cover" style={{ objectPosition: images.hero.position }} />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/85 via-forest-950/45 to-forest-950/5" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-forest-950/60 to-transparent" aria-hidden="true" />

        <div className="container-page pb-44 pt-36">
          <div className="max-w-3xl">
            <h1 className="h-display rise">
              {/* Chinese: break after the comma rather than mid-word */}
              {h.hero.title.split("，").map((part, i, parts) => (
                <span key={part} className="block">
                  {part}
                  {i < parts.length - 1 ? "，" : ""}
                </span>
              ))}
            </h1>
            <p className="rise mt-6 max-w-lg text-white/90 sm:text-lg" style={{ animationDelay: "100ms" }}>
              {h.hero.sub}
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: "200ms" }}>
              <Link href="/apply" className="btn btn-primary">
                {h.partner.cta}
              </Link>
              <a href="#how-it-works" className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-wide">
                {t.footer.links.how}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink-950 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Glass card */}
        <div className="container-page absolute inset-x-0 bottom-8 sm:bottom-10">
          <Link
            href="/showroom"
            className="rise flex w-fit max-w-full items-center gap-4 rounded-[1.75rem] border border-white/20 bg-white/15 p-3 pr-7 backdrop-blur-md transition hover:bg-white/25"
            style={{ animationDelay: "320ms" }}
          >
            <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl sm:w-32">
              <Image src={images.warehouse.src} alt="" fill sizes="128px" className="object-cover" />
            </span>
            <span className="text-sm leading-snug">
              <span className="block font-semibold">{h.gallery.eyebrow}</span>
              <span className="mt-1 block text-white/80">{h.gallery.items[4].caption}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ───────── The opportunity for manufacturers (client-supplied copy) ───────── */}
      <section id="partner" className="section">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="inline-flex rounded-full bg-forest-100 px-4 py-1.5 text-sm font-semibold text-brand-600">{h.partner.market}</p>
              <h2 className="h-section mt-5 text-ink-950">{h.partner.title}</h2>
              <p className="mt-7 text-lg leading-relaxed text-ink-800 text-pretty">{h.partner.lead}</p>
              <p className="mt-5 leading-relaxed text-ink-600 text-pretty">{h.partner.intro}</p>
              <p className="mt-5 leading-relaxed text-ink-600 text-pretty">{h.partner.warehouse}</p>
              <p className="mt-5 leading-relaxed text-ink-600 text-pretty">{h.partner.model}</p>
            </div>
            <div className="tile p-8 sm:p-10">
              <h3 className="text-xl font-semibold text-ink-950">{h.partner.whyTitle}</h3>
              <ol className="mt-6 border-t border-ink-200">
                {h.partner.why.map((item, i) => (
                  <li key={item} className="flex gap-5 border-b border-ink-200 py-4 text-[15px] font-medium text-ink-900">
                    <span className="w-6 shrink-0 pt-0.5 font-mono text-sm font-normal text-brand-600">0{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-6 rounded-[2rem] bg-brand-500 p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">{h.partner.tagline}</p>
            <Link href="/apply" className="btn shrink-0 bg-white text-brand-600 hover:bg-ink-100">
              {h.partner.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Two paths: flat tiles, no photos ───────── */}
      <section>
        <div className="container-page grid gap-5 lg:grid-cols-2">
          {paths.map(({ href, copy, red }, i) => (
            <Link
              key={href}
              href={href}
              className={`group flex min-h-[15rem] flex-col justify-between rounded-[2rem] p-8 transition duration-300 hover:-translate-y-1 sm:p-10 ${
                red ? "bg-brand-500 text-white hover:bg-brand-600" : "bg-sand-100 text-ink-950 hover:bg-sand-200"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className={`font-mono text-sm ${red ? "text-white/80" : "text-brand-600"}`}>0{i + 1}</span>
                <span className={`flex h-11 w-11 items-center justify-center rounded-full transition duration-300 ${red ? "bg-white text-brand-600" : "bg-ink-950 text-white group-hover:bg-brand-500"}`}>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
              <span>
                <span className={`block text-sm font-medium ${red ? "text-white/85" : "text-ink-600"}`}>{copy.label}</span>
                <span className="mt-2 block max-w-md text-2xl font-semibold leading-snug sm:text-[1.7rem]">{copy.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Services: numbered tiles, no photos ───────── */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title={h.services.title} />
            <Link href="/manufacturers#services" className="btn btn-outline">
              {h.services.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.map((s, i) => (
              <li key={s.title} className="tile flex min-h-[9.5rem] flex-col justify-between p-6">
                <span className="font-mono text-sm text-brand-600">0{i + 1}</span>
                <span className="font-semibold leading-snug text-ink-950">{s.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Why a physical presence + figures ───────── */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading title={h.pitch.title} sub={h.pitch.body} />
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/about" className="btn btn-primary">
                {t.nav.about} {site.shortName}
              </Link>
              <Link href="/manufacturers" className="text-xs font-semibold uppercase tracking-wide text-ink-950 underline decoration-2 underline-offset-4 hover:text-brand-600">
                {t.common.learnMore}
              </Link>
            </div>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-4 sm:gap-5">
              {stats.map((s, i) => (
                <div key={s.label.en} className={`flex min-h-[10rem] flex-col justify-center rounded-[1.75rem] p-6 text-center ${i === 3 ? "bg-brand-500 text-white" : "bg-sand-100"}`}>
                  <dd className="font-display text-2xl font-bold sm:text-[2rem]">{loc(s.value)}</dd>
                  <dt className={`mt-3 text-sm ${i === 3 ? "text-white/85" : "text-ink-600"}`}>{loc(s.label)}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-right text-xs text-ink-400">{t.common.sampleData}</p>
          </div>
        </div>
      </section>

      {/* ───────── How it works: photo panel with a steps card ───────── */}
      <section id="how-it-works" className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-950 p-6 sm:p-10 lg:p-12">
            <Image src={images.cranes.src} alt={images.cranes.alt} fill sizes="(min-width: 1280px) 1216px, 100vw" className="pan-photo -z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/80 via-forest-950/40 to-forest-950/10" aria-hidden="true" />
            <div className="grid gap-10 lg:grid-cols-[1fr_25rem] lg:items-center">
              <div className="max-w-md text-white">
                <h2 className="h-section">{h.how.title}</h2>
                <p className="mt-4 text-white/85">{h.how.sub}</p>
                <Link href="/manufacturers#settlement" className="btn btn-ghost-dark mt-8">
                  {t.footer.links.settlement}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="rounded-[1.75rem] bg-white p-6 shadow-lift sm:p-8">
                <ol className="space-y-5">
                  {h.how.steps.map((s, i) => (
                    <li key={s.title} className="flex items-center gap-4">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${i === 0 ? "bg-brand-500 text-white" : "bg-sand-100 text-ink-950"}`}>{i + 1}</span>
                      <div>
                        <h3 className="font-semibold text-ink-950">{s.title}</h3>
                        <p className="text-[13px] text-ink-600">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link href="/apply" className="btn btn-primary mt-7 w-full">
                  {t.common.applyNow}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Expansion map ───────── */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading title={h.map.title} />
            <ol className="mt-8 space-y-3">
              {[1, 2, 3].map((n) => (
                <li key={n} className={`flex items-center gap-4 rounded-full px-6 py-4 text-sm ${n === 1 ? "bg-brand-500 text-white" : "bg-sand-100 text-ink-950"}`}>
                  <span className="font-semibold">{fmt(h.map.phase, { n })}</span>
                  <span className={n === 1 ? "text-white/90" : "text-ink-600"}>{h.map.phases[n - 1]}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-ink-400">{h.map.note}</p>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-forest-900 p-4 sm:p-6">
            <EastAfricaMap />
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="pb-20 sm:pb-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={h.faq.title} />
          <Accordion items={h.faq.items} />
        </div>
      </section>

      {/* ───────── Contact CTA ───────── */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-950 px-7 py-14 text-white sm:px-14 sm:py-20">
            <Image src={images.shipSea.src} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="pan-photo -z-20 object-cover" style={{ objectPosition: images.shipSea.position }} />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 via-forest-950/55 to-forest-950/10" aria-hidden="true" />
            <div className="max-w-xl">
              <h2 className="h-section">{h.contact.title}</h2>
              <p className="mt-4 text-white/85">{h.contact.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/apply" className="btn btn-primary">
                  {t.common.applyNow}
                </Link>
                <Link href="/contact" className="btn btn-ghost-dark">
                  {h.contact.talk}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
