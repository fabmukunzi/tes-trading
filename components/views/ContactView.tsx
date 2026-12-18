"use client";

import { useI18n } from "@/i18n";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/Bits";
import { QrPlaceholder } from "@/components/ui/QrPlaceholder";
import { SimpleForm } from "@/components/ui/SimpleForm";

export function ContactView() {
  const { t, loc } = useI18n();
  const c = t.contact;

  const offices = [
    { key: "china", name: c.offices.china, tag: c.offices.chinaTag, data: site.offices.china },
    { key: "kigali", name: c.offices.kigali, tag: c.offices.kigaliTag, data: site.offices.kigali },
  ];

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} sub={c.sub} />

      <section className="pb-20 sm:pb-28">
        <div className="container-page grid gap-5 lg:grid-cols-3">
          {/* WeChat */}
          <div className="tile flex flex-col p-8">
            <h2 className="text-xl font-semibold text-ink-950">{c.wechat.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{c.wechat.body}</p>
            <div className="mt-auto flex flex-wrap items-end gap-5 pt-8">
              <QrPlaceholder size={120} label={c.wechat.qr} />
              <p className="text-sm">
                <span className="block text-ink-500">{c.wechat.id}</span>
                <span className="mt-0.5 block text-lg font-semibold text-ink-950">{site.wechatId}</span>
              </p>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col rounded-[1.75rem] bg-brand-500 p-8 text-white">
            <h2 className="text-xl font-semibold">{c.whatsapp.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90">{c.whatsapp.body}</p>
            <div className="mt-auto pt-8">
              <p className="text-lg font-semibold">{site.whatsapp.display}</p>
              <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn mt-4 bg-white text-brand-600 hover:bg-ink-100">
                {c.whatsapp.cta}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="tile flex flex-col p-8">
            <h2 className="text-xl font-semibold text-ink-950">{c.email.title}</h2>
            <dl className="mt-auto space-y-5 pt-8 text-[15px]">
              {[
                { label: c.email.manufacturers, value: site.email.manufacturers },
                { label: c.email.buyers, value: site.email.buyers },
              ].map((e) => (
                <div key={e.value}>
                  <dt className="text-sm text-ink-500">{e.label}</dt>
                  <dd>
                    <a href={`mailto:${e.value}`} className="break-all font-semibold text-ink-950 underline decoration-ink-300 underline-offset-4 hover:decoration-brand-500">
                      {e.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section bg-sand-100">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Offices */}
          <div>
            <h2 className="h-section text-ink-950">{c.offices.title}</h2>
            <p className="mt-3 text-xs text-ink-400">{c.offices.placeholder}</p>
            <div className="mt-8 border-t border-ink-200">
              {offices.map((o) => (
                <div key={o.key} className="border-b border-ink-200 py-7">
                  <p className="text-sm font-medium text-brand-600">{o.tag}</p>
                  <h3 className="mt-1 text-xl font-semibold text-ink-950">{o.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{loc(o.data.address)}</p>
                  <p className="mt-1 text-[15px] text-ink-700">{o.data.phone}</p>
                  <p className="mt-1 text-sm text-ink-500">{loc(o.data.hours)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[1.75rem] bg-white p-6 sm:p-9">
            <h2 className="text-2xl font-semibold text-ink-950">{c.form.title}</h2>
            <p className="mt-1.5 text-[15px] text-ink-600">{c.form.sub}</p>
            <div className="mt-7">
              <SimpleForm
                id="contact"
                kind="contact"
                successTitle={c.form.successTitle}
                successBody={c.form.successBody}
                fields={[
                  { name: "name", label: t.form.name, required: true },
                  { name: "company", label: t.form.company },
                  { name: "email", label: t.form.emailLabel, type: "email", required: true },
                  { name: "wechat", label: `${t.form.wechat} / ${t.form.phone}` },
                  { name: "role", label: c.form.iam, type: "select", required: true, options: c.form.roles, full: true },
                  { name: "message", label: t.form.message, type: "textarea", required: true },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
