"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Pencil } from "lucide-react";
import { useI18n, fmt } from "@/i18n";
import { site } from "@/data/site";
import { markets } from "@/data/home";
import { saveSubmission } from "@/lib/submissions";
import { Field, isEmail } from "@/components/ui/Field";
import { FileDrop, type PickedFile } from "@/components/ui/FileDrop";

const EMPLOYEES = ["1–50", "51–200", "201–500", "501–1,000", "1,000+"];
const TOTAL = 5;

/** Selections are stored as option indexes so they survive a language switch mid-form. */
type Data = {
  companyName: string;
  city: string;
  founded: string;
  employees: string;
  website: string;
  wechat: string;
  contactName: string;
  jobTitle: string;
  email: string;
  phone: string;
  categories: number[];
  productDesc: string;
  certs: number[];
  models: number[];
  volume: string;
  demo: string;
  markets: string[];
  notes: string;
  consent: boolean;
};

const empty: Data = {
  companyName: "",
  city: "",
  founded: "",
  employees: "",
  website: "",
  wechat: "",
  contactName: "",
  jobTitle: "",
  email: "",
  phone: "",
  categories: [],
  productDesc: "",
  certs: [],
  models: [],
  volume: "",
  demo: "",
  markets: ["rw"],
  notes: "",
  consent: false,
};

type Errors = Partial<Record<keyof Data, string>>;

function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Chips({
  options,
  selected,
  onToggle,
  labelledBy,
}: {
  options: { value: number | string; label: string }[];
  selected: (number | string)[];
  onToggle: (value: number | string) => void;
  labelledBy: string;
}) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o.value);
        return (
          <button key={o.value} type="button" aria-pressed={on} onClick={() => onToggle(o.value)} className={`chip ${on ? "chip-active" : ""}`}>
            {on && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function ApplyView() {
  const { t, loc } = useI18n();
  const a = t.apply;
  const brand = site.name;
  const top = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [photos, setPhotos] = useState<PickedFile[]>([]);
  const [catalogues, setCatalogues] = useState<PickedFile[]>([]);
  const [certFiles, setCertFiles] = useState<PickedFile[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const set = <K extends keyof Data>(key: K, value: Data[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (s: number): Errors => {
    const e: Errors = {};
    const req = (k: keyof Data) => {
      if (!String(data[k]).trim()) e[k] = t.form.required;
    };
    if (s === 1) {
      (["companyName", "city", "founded", "employees", "wechat", "contactName", "email"] as const).forEach(req);
      const year = Number(data.founded);
      if (data.founded && !(Number.isInteger(year) && year >= 1900 && year <= new Date().getFullYear())) e.founded = t.form.year;
      if (data.email && !isEmail(data.email)) e.email = t.form.email;
    }
    if (s === 2) {
      if (!data.categories.length) e.categories = t.form.chooseOne;
      req("productDesc");
    }
    if (s === 4) {
      if (!data.models.length) e.models = t.form.chooseOne;
      req("volume");
      req("demo");
    }
    if (s === 5 && !data.consent) e.consent = t.form.consent;
    return e;
  };

  const go = (next: number) => {
    setStep(next);
    setErrors({});
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const onNext = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(step);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`apply-${first}`)?.focus();
      return;
    }
    if (step < TOTAL) return go(step + 1);

    setSubmitting(true);
    window.setTimeout(() => {
      const saved = saveSubmission("application", {
        ...data,
        files: {
          photos: photos.map((f) => f.file.name),
          catalogues: catalogues.map((f) => f.file.name),
          certificates: certFiles.map((f) => f.file.name),
        },
      });
      setReference(saved.id);
      setSubmitting(false);
      requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }, 800);
  };

  const input = (key: keyof Data, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input
      id={`apply-${key}`}
      className="field-input"
      value={String(data[key])}
      onChange={(e) => set(key, e.target.value as never)}
      aria-invalid={errors[key] ? true : undefined}
      aria-describedby={errors[key] ? `apply-${key}-error` : undefined}
      {...props}
    />
  );

  const modelNames = t.manufacturers.models.cols.map((c) => c.name);

  /* ───────── Success screen ───────── */
  if (reference) {
    const s = a.success;
    return (
      <section className="section bg-sand-100">
        <div ref={top} className="container-page max-w-3xl">
          <div className="card p-7 sm:p-10">
            <CheckCircle2 className="h-12 w-12 text-emerald-600" aria-hidden="true" />
            <h1 className="mt-5 text-3xl font-semibold text-ink-950 sm:text-4xl">{s.title}</h1>
            <p className="mt-3 text-lg leading-relaxed text-ink-600">{fmt(s.body, { name: data.contactName })}</p>
            <p className="mt-5 inline-flex items-center gap-3 rounded-lg bg-sand-100 px-4 py-2.5 text-sm">
              <span className="text-ink-500">{s.ref}</span>
              <span className="font-mono font-medium text-ink-950">{reference}</span>
            </p>

            <h2 className="mt-10 text-base font-semibold text-ink-950">{s.trackerTitle}</h2>
            <ol className="mt-5 grid gap-0 sm:grid-cols-4">
              {s.tracker.map((stage, i) => {
                const done = i === 0;
                const current = i === 1;
                return (
                  <li key={stage.title} className="relative flex gap-4 pb-6 sm:block sm:pb-0 sm:pr-4" aria-current={current ? "step" : undefined}>
                    {i < 3 && (
                      <span
                        className={`absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 sm:left-8 sm:top-[15px] sm:h-0.5 sm:w-[calc(100%-2rem)] ${done ? "bg-emerald-500" : "bg-ink-100"}`}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        done ? "bg-emerald-500 text-white" : current ? "bg-brand-500 text-white ring-4 ring-brand-500/25" : "bg-ink-100 text-ink-400"
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : i + 1}
                    </span>
                    <div className="sm:mt-3">
                      <p className={`flex flex-wrap items-center gap-2 text-sm font-semibold ${done || current ? "text-ink-950" : "text-ink-400"}`}>
                        {stage.title}
                        {current && <span className="badge bg-gold-300/40 text-gold-700">{s.current}</span>}
                      </p>
                      <p className={`mt-0.5 text-[13px] leading-snug ${done || current ? "text-ink-600" : "text-ink-400"}`}>{stage.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 flex flex-wrap gap-3 border-t border-ink-100 pt-7">
              <Link href="/portal" className="btn btn-dark">
                {s.portal}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/" className="btn btn-outline">
                {s.home}
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ───────── Review helpers ───────── */
  const none = <span className="text-ink-400">{a.review.none}</span>;
  const list = (items: string[]) => (items.length ? items.join(" · ") : none);
  const filesLabel = (files: PickedFile[]) => (files.length ? fmt(a.review.files, { n: files.length }) : none);
  const review: { step: number; title: string; rows: [string, React.ReactNode][] }[] = [
    {
      step: 1,
      title: a.company.title,
      rows: [
        [a.company.name, data.companyName],
        [a.company.city, data.city],
        [a.company.founded, data.founded],
        [a.company.employees, data.employees],
        [a.company.website, data.website || none],
        [a.company.wechat, data.wechat],
        [a.company.contact, [data.contactName, data.jobTitle].filter(Boolean).join(", ")],
        [a.company.email, data.email],
        [a.company.phone, data.phone || none],
      ],
    },
    {
      step: 2,
      title: a.products.title,
      rows: [
        [a.products.categories, list(data.categories.map((i) => a.products.list[i]))],
        [a.products.desc, data.productDesc],
        [a.products.photos, filesLabel(photos)],
        [a.products.catalogues, filesLabel(catalogues)],
      ],
    },
    {
      step: 3,
      title: a.certs.title,
      rows: [
        [a.certs.held, list(data.certs.map((i) => a.certs.list[i]))],
        [a.certs.upload, filesLabel(certFiles)],
      ],
    },
    {
      step: 4,
      title: a.partnership.title,
      rows: [
        [a.partnership.models, list(data.models.map((i) => modelNames[i]))],
        [a.partnership.volume, data.volume ? a.partnership.volumes[Number(data.volume)] : none],
        [a.partnership.demo, data.demo ? a.partnership.demoOpts[Number(data.demo)] : none],
        [a.partnership.markets, list(markets.filter((m) => data.markets.includes(m.id)).map((m) => loc(m.name)))],
        [a.partnership.notes, data.notes || none],
      ],
    },
  ];

  /* ───────── Form ───────── */
  return (
    <>
      <section className="bg-forest-900 text-white">
        <div className="container-page py-12 sm:py-14">
          <p className="eyebrow-dark">{a.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{fmt(a.title, { brand })}</h1>
          <p className="mt-3 max-w-2xl text-ink-300">{a.sub}</p>
        </div>
      </section>

      <section className="bg-sand-100 pb-20 pt-8 sm:pb-24">
        <div ref={top} className="container-page max-w-4xl">
          {/* Progress */}
          <nav aria-label={fmt(a.stepOf, { n: step, total: TOTAL })} className="card p-4 sm:p-5">
            <div className="flex items-center justify-between text-sm sm:hidden">
              <span className="font-semibold text-ink-950">{a.steps[step - 1]}</span>
              <span className="font-mono text-xs text-ink-500">{fmt(a.stepOf, { n: step, total: TOTAL })}</span>
            </div>
            <ol className="hidden grid-cols-5 gap-2 sm:grid">
              {a.steps.map((label, i) => {
                const n = i + 1;
                const done = n < step;
                const current = n === step;
                return (
                  <li key={label}>
                    <button
                      type="button"
                      disabled={!done}
                      onClick={() => go(n)}
                      aria-current={current ? "step" : undefined}
                      className={`flex w-full items-center gap-2.5 rounded-lg text-left text-sm font-medium ${
                        current ? "text-ink-950" : done ? "text-ink-700 hover:text-ink-950" : "text-ink-400"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                          done ? "bg-forest-900 text-white" : current ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-400"
                        }`}
                      >
                        {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /> : n}
                      </span>
                      <span className="truncate">{label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div
              className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-100 sm:mt-4"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={TOTAL}
              aria-valuenow={step}
            >
              <div className="h-full rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${(step / TOTAL) * 100}%` }} />
            </div>
          </nav>

          <form onSubmit={onNext} noValidate className="card mt-5 p-6 sm:p-9">
            {step === 1 && (
              <fieldset>
                <legend className="text-2xl font-semibold text-ink-950">{a.company.title}</legend>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <Field id="apply-companyName" label={a.company.name} error={errors.companyName} className="sm:col-span-2">
                    {input("companyName", { placeholder: a.company.namePh, autoComplete: "organization" })}
                  </Field>
                  <Field id="apply-city" label={a.company.city} error={errors.city}>
                    {input("city", { placeholder: a.company.cityPh })}
                  </Field>
                  <Field id="apply-founded" label={a.company.founded} error={errors.founded}>
                    {input("founded", { inputMode: "numeric", maxLength: 4, placeholder: "2008" })}
                  </Field>
                  <Field id="apply-employees" label={a.company.employees} error={errors.employees}>
                    <select
                      id="apply-employees"
                      className="field-input"
                      value={data.employees}
                      onChange={(e) => set("employees", e.target.value)}
                      aria-invalid={errors.employees ? true : undefined}
                    >
                      <option value="">{t.form.select}</option>
                      {EMPLOYEES.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id="apply-website" label={a.company.website} optional>
                    {input("website", { placeholder: "www.example.cn", inputMode: "url" })}
                  </Field>
                  <Field id="apply-contactName" label={a.company.contact} error={errors.contactName}>
                    {input("contactName", { autoComplete: "name" })}
                  </Field>
                  <Field id="apply-jobTitle" label={a.company.title2} optional>
                    {input("jobTitle", { autoComplete: "organization-title" })}
                  </Field>
                  <Field id="apply-wechat" label={a.company.wechat} error={errors.wechat}>
                    {input("wechat")}
                  </Field>
                  <Field id="apply-email" label={a.company.email} error={errors.email}>
                    {input("email", { type: "email", autoComplete: "email", placeholder: "name@company.com" })}
                  </Field>
                  <Field id="apply-phone" label={a.company.phone} optional>
                    {input("phone", { type: "tel", autoComplete: "tel", placeholder: "+86" })}
                  </Field>
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="text-2xl font-semibold text-ink-950">{a.products.title}</legend>
                <div className="mt-7 space-y-7">
                  <div>
                    <p id="apply-categories-label" className="field-label">
                      {a.products.categories} <span className="ml-1 font-normal text-ink-400">{a.products.categoriesHint}</span>
                    </p>
                    <div id="apply-categories" tabIndex={-1}>
                      <Chips
                        labelledBy="apply-categories-label"
                        options={a.products.list.map((label, value) => ({ value, label }))}
                        selected={data.categories}
                        onToggle={(v) => set("categories", toggle(data.categories, v as number))}
                      />
                    </div>
                    {errors.categories && <p role="alert" className="field-error">{errors.categories}</p>}
                  </div>
                  <Field id="apply-productDesc" label={a.products.desc} error={errors.productDesc}>
                    <textarea
                      id="apply-productDesc"
                      rows={4}
                      className="field-input"
                      placeholder={a.products.descPh}
                      value={data.productDesc}
                      onChange={(e) => set("productDesc", e.target.value)}
                      aria-invalid={errors.productDesc ? true : undefined}
                    />
                  </Field>
                  <FileDrop id="apply-photos" label={a.products.photos} hint={a.products.photosHint} accept="image/*" max={10} files={photos} onChange={setPhotos} />
                  <FileDrop
                    id="apply-catalogues"
                    label={a.products.catalogues}
                    hint={a.products.cataloguesHint}
                    accept=".pdf,.xls,.xlsx,.doc,.docx"
                    files={catalogues}
                    onChange={setCatalogues}
                  />
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend className="text-2xl font-semibold text-ink-950">{a.certs.title}</legend>
                <div className="mt-7 space-y-7">
                  <div>
                    <p id="apply-certs-label" className="field-label">{a.certs.held}</p>
                    <Chips
                      labelledBy="apply-certs-label"
                      options={a.certs.list.map((label, value) => ({ value, label }))}
                      selected={data.certs}
                      onToggle={(v) => set("certs", toggle(data.certs, v as number))}
                    />
                  </div>
                  <FileDrop id="apply-certFiles" label={a.certs.upload} hint={a.certs.uploadHint} accept=".pdf,image/*" files={certFiles} onChange={setCertFiles} />
                  <p className="rounded-xl border border-gold-400/40 bg-gold-400/10 p-4 text-sm leading-relaxed text-ink-800">{a.certs.note}</p>
                </div>
              </fieldset>
            )}

            {step === 4 && (
              <fieldset>
                <legend className="text-2xl font-semibold text-ink-950">{a.partnership.title}</legend>
                <div className="mt-7 space-y-7">
                  <div>
                    <p id="apply-models-label" className="field-label">{a.partnership.models}</p>
                    <p className="-mt-1 mb-3 text-[13px] text-ink-500">{a.partnership.modelsHint}</p>
                    <div id="apply-models" tabIndex={-1}>
                      <Chips
                        labelledBy="apply-models-label"
                        options={modelNames.map((label, value) => ({ value, label }))}
                        selected={data.models}
                        onToggle={(v) => set("models", toggle(data.models, v as number))}
                      />
                    </div>
                    {errors.models && <p role="alert" className="field-error">{errors.models}</p>}
                    <p className="mt-3 text-[13px]">
                      <Link href="/manufacturers#models" target="_blank" className="font-medium text-brand-700 underline underline-offset-2">
                        {t.manufacturers.hero.cta2}
                      </Link>
                    </p>
                  </div>
                  <Field id="apply-volume" label={a.partnership.volume} error={errors.volume}>
                    <select
                      id="apply-volume"
                      className="field-input sm:max-w-sm"
                      value={data.volume}
                      onChange={(e) => set("volume", e.target.value)}
                      aria-invalid={errors.volume ? true : undefined}
                    >
                      <option value="">{t.form.select}</option>
                      {a.partnership.volumes.map((o, i) => (
                        <option key={o} value={String(i)}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div>
                    <p id="apply-demo-label" className="field-label">{a.partnership.demo}</p>
                    <div id="apply-demo" tabIndex={-1} role="radiogroup" aria-labelledby="apply-demo-label" className="grid gap-2">
                      {a.partnership.demoOpts.map((o, i) => (
                        <label
                          key={o}
                          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[15px] transition ${
                            data.demo === String(i) ? "border-ink-900 bg-sand-50 text-ink-950" : "border-ink-200 text-ink-700 hover:border-ink-400"
                          }`}
                        >
                          <input
                            type="radio"
                            name="demo"
                            value={i}
                            checked={data.demo === String(i)}
                            onChange={() => set("demo", String(i))}
                            className="h-4 w-4 accent-ink-900"
                          />
                          {o}
                        </label>
                      ))}
                    </div>
                    {errors.demo && <p role="alert" className="field-error">{errors.demo}</p>}
                  </div>
                  <div>
                    <p id="apply-markets-label" className="field-label">
                      {a.partnership.markets} <span className="ml-1 font-normal text-ink-400">({t.common.optional})</span>
                    </p>
                    <Chips
                      labelledBy="apply-markets-label"
                      options={markets.map((m) => ({ value: m.id, label: loc(m.name) }))}
                      selected={data.markets}
                      onToggle={(v) => set("markets", toggle(data.markets, v as string))}
                    />
                  </div>
                  <Field id="apply-notes" label={a.partnership.notes} optional>
                    <textarea
                      id="apply-notes"
                      rows={3}
                      className="field-input"
                      placeholder={a.partnership.notesPh}
                      value={data.notes}
                      onChange={(e) => set("notes", e.target.value)}
                    />
                  </Field>
                </div>
              </fieldset>
            )}

            {step === 5 && (
              <div>
                <h2 className="text-2xl font-semibold text-ink-950">{a.review.title}</h2>
                <p className="mt-1.5 text-ink-600">{a.review.sub}</p>
                <div className="mt-7 space-y-5">
                  {review.map((block) => (
                    <section key={block.step} className="rounded-xl border border-ink-100">
                      <header className="flex items-center justify-between gap-3 border-b border-ink-100 bg-sand-50 px-5 py-3">
                        <h3 className="text-sm font-semibold text-ink-950">{block.title}</h3>
                        <button type="button" onClick={() => go(block.step)} className="inline-flex items-center gap-1.5 rounded text-[13px] font-semibold text-forest-700 hover:text-forest-600">
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          {a.review.edit}
                        </button>
                      </header>
                      <dl className="divide-y divide-ink-100 px-5 text-sm">
                        {block.rows.map(([label, value]) => (
                          <div key={label} className="grid gap-1 py-2.5 sm:grid-cols-[14rem_1fr] sm:gap-4">
                            <dt className="text-ink-500">{label}</dt>
                            <dd className="whitespace-pre-line break-words font-medium text-ink-900">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  ))}
                </div>
                <label className="mt-7 flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-ink-800">
                  <input
                    id="apply-consent"
                    type="checkbox"
                    checked={data.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-ink-900"
                    aria-invalid={errors.consent ? true : undefined}
                  />
                  {fmt(a.review.consent, { brand })}
                </label>
                {errors.consent && <p role="alert" className="field-error">{errors.consent}</p>}
              </div>
            )}

            <div className="mt-9 flex items-center justify-between gap-3 border-t border-ink-100 pt-6">
              {step > 1 ? (
                <button type="button" onClick={() => go(step - 1)} className="btn btn-outline">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t.common.back}
                </button>
              ) : (
                <span />
              )}
              <button type="submit" className={`btn ${step === TOTAL ? "btn-primary" : "btn-dark"}`} disabled={submitting}>
                {step === TOTAL ? (submitting ? t.form.sending : a.review.submit) : t.common.next}
                {step < TOTAL && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </form>
          <p className="mt-4 text-center text-xs text-ink-400">{t.form.prototypeNote}</p>
        </div>
      </section>
    </>
  );
}
