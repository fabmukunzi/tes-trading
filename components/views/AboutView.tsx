"use client";

import Link from "next/link";
import { useI18n, fmt } from "@/i18n";
import { site } from "@/data/site";
import { images } from "@/data/images";
import { PageHero, SectionHeading } from "@/components/ui/Bits";

export function AboutView() {
  const { t } = useI18n();
  const a = t.about;
  const brand = site.name;
  const founders = [a.team.china, a.team.africa];

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} sub={a.sub} image={images.kigali} />

      {/* Mission */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading title={a.mission.title} />
          <div className="space-y-5 text-lg leading-relaxed text-ink-700">
            {a.mission.body.map((p) => (
              <p key={p}>{fmt(p, { brand })}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <SectionHeading title={a.team.title} sub={a.team.sub} />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {founders.map((f, i) => (
              <div key={f.tag} className={`rounded-[1.75rem] p-8 sm:p-10 ${i === 0 ? "bg-brand-500 text-white" : "bg-sand-100"}`}>
                <p className={`text-sm font-medium ${i === 0 ? "text-white/80" : "text-brand-600"}`}>{f.tag}</p>
                <h3 className="mt-2 text-2xl font-semibold">{f.name}</h3>
                <p className={`mt-1 text-[15px] ${i === 0 ? "text-white/85" : "text-ink-600"}`}>{f.role}</p>
                <ul className={`mt-8 border-t text-[15px] ${i === 0 ? "border-white/25" : "border-ink-200"}`}>
                  {f.duties.map((d) => (
                    <li key={d} className={`border-b py-3 ${i === 0 ? "border-white/25" : "border-ink-200"}`}>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <SectionHeading title={a.values.title} />
          <div className="mt-12 grid gap-x-8 gap-y-10 border-t border-ink-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => (
              <div key={v.title}>
                <span className="font-mono text-sm text-brand-600">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink-950">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="rounded-[2rem] bg-forest-900 p-8 text-white sm:p-14">
            <SectionHeading dark title={a.vision.title} sub={a.vision.sub} />
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {a.vision.items.map((v, i) => (
                <li key={v.when} className="border-t border-white/20 pt-6">
                  <span className={`text-sm font-semibold ${i === 0 ? "text-brand-400" : "text-white/55"}`}>{v.when}</span>
                  <h3 className="mt-2 text-xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{v.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-xs text-white/45">{a.vision.note}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/apply" className="btn btn-primary">
                {t.common.applyNow}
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
