"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n, fmt } from "@/i18n";
import { site } from "@/data/site";
import { images } from "@/data/images";
import { PageHero, SectionHeading } from "@/components/ui/Bits";

const num = (i: number) => String(i + 1).padStart(2, "0");

export function ManufacturersView() {
  const { t } = useI18n();
  const m = t.manufacturers;
  const brand = site.name;
  const rows = ["risk", "paid", "min", "best"] as const;

  return (
    <>
      <PageHero eyebrow={m.hero.eyebrow} title={m.hero.title} sub={m.hero.sub} image={images.shipPort}>
        <Link href="/apply" className="btn btn-primary">
          {t.common.applyNow}
        </Link>
        <a href="#models" className="btn btn-outline">
          {m.hero.cta2}
        </a>
      </PageHero>

      {/* Trust: three questions */}
      <section className="section">
        <div className="container-page">
          <SectionHeading title={m.trust.title} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {m.trust.items.map((item, i) => (
              <div key={item.q} className={`flex min-h-[17rem] flex-col justify-between rounded-[1.75rem] p-8 ${i === 0 ? "bg-brand-500 text-white" : "bg-sand-100"}`}>
                <span className={`font-mono text-sm ${i === 0 ? "text-white/80" : "text-brand-600"}`}>{num(i)}</span>
                <div>
                  <h3 className="text-2xl font-semibold leading-snug">{item.q}</h3>
                  <p className={`mt-3 text-[15px] leading-relaxed ${i === 0 ? "text-white/90" : "text-ink-600"}`}>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why East Africa */}
      <section id="market" className="pb-20 sm:pb-28">
        <div className="container-page">
          <SectionHeading title={m.why.title} />
          <dl className="mt-12 grid gap-x-8 gap-y-10 border-t border-ink-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {m.why.items.map((item) => (
              <div key={item.title}>
                <dd className="font-display text-3xl font-bold text-ink-950 sm:text-4xl">{item.figure}</dd>
                <dt className="mt-3 max-w-[14rem] text-[15px] leading-snug text-ink-600">{item.title}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs text-ink-400">{m.why.note}</p>
        </div>
      </section>

      {/* Services in detail */}
      <section id="services" className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading title={m.services.title} />
          <ol className="mt-12 grid gap-x-16 border-t border-ink-200 md:grid-cols-2">
            {t.services.map((s, i) => (
              <li key={s.title} className="flex gap-6 border-b border-ink-200 py-7">
                <span className="w-7 shrink-0 pt-1 font-mono text-sm text-brand-600">{num(i)}</span>
                <div>
                  <h3 className="text-lg font-semibold text-ink-950">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Partnership models */}
      <section id="models" className="section">
        <div className="container-page">
          <SectionHeading title={m.models.title} sub={m.models.sub} />

          {/* Desktop: comparison table */}
          <div className="mt-12 hidden lg:block">
            <table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr>
                  <th className="w-[15%] p-5" />
                  {m.models.cols.map((c, i) => (
                    <th key={c.name} scope="col" className={`p-5 align-bottom text-base font-semibold text-ink-950 ${i === 0 ? "rounded-t-[1.5rem] bg-sand-100" : ""}`}>
                      {i === 0 && <span className="mb-3 block w-fit rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold text-white">{m.models.popular}</span>}
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={r} className="align-top">
                    <th scope="row" className="border-t border-ink-200 py-5 pr-5 text-[13px] font-medium text-ink-500">
                      {m.models.rows[r]}
                    </th>
                    {m.models.cols.map((c, i) => (
                      <td
                        key={c.name}
                        className={`border-t border-ink-200 p-5 leading-relaxed text-ink-800 ${i === 0 ? `bg-sand-100 ${ri === rows.length - 1 ? "rounded-b-[1.5rem]" : ""}` : ""}`}
                      >
                        {fmt(c[r], { brand })}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: one tile per model */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
            {m.models.cols.map((c, i) => (
              <div key={c.name} className="tile p-6">
                {i === 0 && <span className="mb-3 block w-fit rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold text-white">{m.models.popular}</span>}
                <h3 className="text-lg font-semibold text-ink-950">{c.name}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {rows.map((r) => (
                    <div key={r}>
                      <dt className="text-xs font-medium text-ink-500">{m.models.rows[r]}</dt>
                      <dd className="mt-0.5 leading-relaxed text-ink-800">{fmt(c[r], { brand })}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-600">
            <span className="font-semibold text-ink-950">{m.models.membershipTitle}.</span> {m.models.membership}
          </p>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-ink-400">{m.models.note}</p>
        </div>
      </section>

      {/* Settlement */}
      <section id="settlement" className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="rounded-[2rem] bg-forest-900 p-7 text-white sm:p-12">
            <SectionHeading dark title={m.settlement.title} sub={m.settlement.sub} />

            {/* Currency rail */}
            <div className="mt-12 grid grid-cols-5 gap-1 text-[11px] font-semibold uppercase tracking-wide" aria-hidden="true">
              <span className="col-span-3 rounded-full bg-white/15 px-4 py-2">Kigali · RWF</span>
              <span className="col-span-2 rounded-full bg-brand-500 px-4 py-2">China · RMB / USD</span>
            </div>

            <ol className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
              {m.settlement.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="font-mono text-sm text-white/50">{num(i)}</span>
                  <h3 className="mt-3 font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{s.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3">
              {m.settlement.points.map((p) => (
                <div key={p.title}>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{p.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-white/45">{m.settlement.note}</p>
          </div>
        </div>
      </section>

      {/* Logistics */}
      <section id="logistics" className="pb-20 sm:pb-28">
        <div className="container-page">
          <SectionHeading title={m.logistics.title} sub={m.logistics.sub} />

          <ol className="mt-14 grid gap-y-8 lg:grid-cols-5">
            {m.logistics.legs.map((leg, i) => (
              <li key={leg.place} className="relative border-l border-ink-200 pb-2 pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pr-6 lg:pt-7">
                <span
                  className={`absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full lg:-top-[5px] lg:left-0 ${i === 0 || i === 4 ? "bg-brand-500" : "bg-ink-950"}`}
                  aria-hidden="true"
                />
                <p className="font-display text-lg font-bold text-ink-950">{leg.time}</p>
                <h3 className="mt-2 font-semibold text-ink-950">{leg.place}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-600">{leg.detail}</p>
              </li>
            ))}
          </ol>

          <div className="tile mt-12 flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-sm text-ink-600">{m.logistics.total}</p>
              <p className="mt-1 font-display text-3xl font-bold text-ink-950">{m.logistics.totalValue}</p>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-ink-500">{m.logistics.note}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="flex flex-col gap-8 rounded-[2rem] bg-brand-500 p-8 text-white sm:p-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="h-section">{m.cta.title}</h2>
              <p className="mt-4 text-white/90">{m.cta.body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/apply" className="btn bg-white text-brand-600 hover:bg-ink-100">
                {t.common.applyNow}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn btn-ghost-dark">
                {t.home.contact.talk}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
