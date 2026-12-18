"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle, ArrowRight, Boxes, CalendarDays, Check, CheckCircle2, Clock, Download, Hourglass, LayoutDashboard,
  Lightbulb, Lock, LogOut, PackageCheck, Presentation, TrendingDown, Video, Wallet,
} from "lucide-react";
import { useI18n, fmt } from "@/i18n";
import { useAuth } from "@/lib/auth";
import { demos, insights, inventory, monthlySales, payouts, portalAccount } from "@/data/portal";
import { Field, isEmail } from "@/components/ui/Field";
import { SampleTag } from "@/components/ui/Bits";
import { SimpleForm } from "@/components/ui/SimpleForm";
import { SalesChart } from "@/components/diagrams/SalesChart";

const num = (n: number) => n.toLocaleString("en-US");
const rmb = (n: number) => `¥${num(n)}`;

type Tab = "overview" | "inventory" | "payouts" | "insights" | "demos";
const tabIcons: Record<Tab, typeof Boxes> = {
  overview: LayoutDashboard,
  inventory: Boxes,
  payouts: Wallet,
  insights: Lightbulb,
  demos: Presentation,
};

/* ───────── Login ───────── */
function Login() {
  const { t } = useI18n();
  const { signIn } = useAuth();
  const l = t.portal.login;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!email.trim()) next.email = t.form.required;
    else if (!isEmail(email)) next.email = t.form.email;
    if (!password) next.password = t.form.required;
    setErrors(next);
    if (!next.email && !next.password) signIn(email.trim());
  };

  return (
    <section className="relative overflow-hidden bg-forest-900 text-white">
      <div className="container-page relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow-dark">{l.eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl">{l.title}</h1>
          <p className="mt-5 max-w-lg text-lg text-ink-300">{l.sub}</p>
          <ul className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
            {l.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-ink-100">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate className="w-full max-w-md justify-self-center rounded-3xl bg-white p-7 text-ink-900 shadow-lift sm:p-9 lg:justify-self-end">
          <span className="icon-chip">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-ink-950">{t.common.portalLogin}</h2>
          <div className="mt-6 space-y-4">
            <Field id="login-email" label={l.email} error={errors.email}>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                className="field-input"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={errors.email ? true : undefined}
              />
            </Field>
            <Field id="login-password" label={l.password} error={errors.password}>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                className="field-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={errors.password ? true : undefined}
              />
            </Field>
          </div>
          <button type="submit" className="btn btn-dark mt-6 w-full">
            {l.signIn}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-4 rounded-lg bg-sand-100 px-3.5 py-2.5 text-[13px] text-ink-600">{l.hint}</p>
          <p className="mt-5 text-sm text-ink-500">
            {l.noAccount}{" "}
            <Link href="/apply" className="font-semibold text-forest-700 underline underline-offset-2">
              {t.common.applyNow}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}

/* ───────── Shared bits ───────── */
function Panel({ title, sub, action, children, className = "" }: { title?: string; sub?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card p-5 sm:p-6 ${className}`}>
      {title && (
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-ink-950">{title}</h2>
            {sub && <p className="text-sm text-ink-500">{sub}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

function StockStatus({ status }: { status: "healthy" | "low" | "slow" }) {
  const { t } = useI18n();
  const map = {
    healthy: { cls: "bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
    low: { cls: "bg-gold-300/40 text-gold-700", Icon: AlertTriangle },
    slow: { cls: "bg-ink-100 text-ink-600", Icon: TrendingDown },
  } as const;
  const { cls, Icon } = map[status];
  return (
    <span className={`badge whitespace-nowrap ${cls}`}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      {t.portal.inv.statuses[status]}
    </span>
  );
}

function PayoutStatus({ status }: { status: "paid" | "processing" | "accruing" }) {
  const { t } = useI18n();
  const map = {
    paid: { cls: "bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
    processing: { cls: "bg-gold-300/40 text-gold-700", Icon: Clock },
    accruing: { cls: "bg-ink-100 text-ink-600", Icon: Hourglass },
  } as const;
  const { cls, Icon } = map[status];
  return (
    <span className={`badge whitespace-nowrap ${cls}`}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      {t.portal.payout.statuses[status]}
    </span>
  );
}

/** Paid vs owed as one segmented bar, directly labelled. */
function PayoutMeter({ paid, owed }: { paid: number; owed: number }) {
  const { t } = useI18n();
  const p = t.portal.payout;
  const paidPct = (paid / (paid + owed)) * 100;
  return (
    <div>
      <div className="flex h-3 gap-0.5" role="img" aria-label={`${p.paid} ${rmb(paid)}, ${p.owed} ${rmb(owed)}`}>
        <span className="rounded-l-full bg-ink-600" style={{ width: `${paidPct}%` }} />
        <span className="flex-1 rounded-r-full bg-gold-400" />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <dt className="flex items-center gap-2 text-xs font-medium text-ink-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-ink-600" aria-hidden="true" />
            {p.paid}
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-ink-950">{rmb(paid)}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-xs font-medium text-ink-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-gold-400" aria-hidden="true" />
            {p.owed}
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-ink-950">{rmb(owed)}</dd>
        </div>
      </dl>
    </div>
  );
}

/* ───────── Dashboard ───────── */
function Dashboard() {
  const { t, loc } = useI18n();
  const { user, signOut } = useAuth();
  const p = t.portal;
  const [tab, setTab] = useState<Tab>("overview");
  const [checkRequested, setCheckRequested] = useState(false);

  const inStock = inventory.reduce((s, i) => s + i.inStock, 0);
  const onDisplay = inventory.reduce((s, i) => s + i.onDisplay, 0);
  const sold = inventory.reduce((s, i) => s + i.sold, 0);
  const received = inventory.reduce((s, i) => s + i.received, 0);
  const revenue = monthlySales.reduce((s, m) => s + m.revenueRwfM, 0);
  const paid = payouts.filter((x) => x.status === "paid").reduce((s, x) => s + x.amountRmb, 0);
  const owed = payouts.filter((x) => x.status !== "paid").reduce((s, x) => s + x.amountRmb, 0);
  const nextPayout = payouts.find((x) => x.status === "processing");
  const alerts = inventory.filter((i) => i.status !== "healthy");

  const kpis = [
    { Icon: Boxes, label: p.kpi.inStock, value: num(inStock), sub: fmt(p.kpi.inStockSub, { n: onDisplay }) },
    { Icon: PackageCheck, label: p.kpi.sold, value: num(sold), sub: fmt(p.kpi.soldSub, { pct: Math.round((sold / received) * 100) }) },
    { Icon: CalendarDays, label: p.kpi.revenue, value: `${revenue.toFixed(1)}M`, sub: p.kpi.revenueSub },
    { Icon: Wallet, label: p.kpi.owed, value: rmb(owed), sub: nextPayout ? loc(nextPayout.date) : "", accent: true },
  ];

  const inventoryTable = (
    <div className="-mx-5 overflow-x-auto sm:-mx-6">
      <table className="w-full min-w-[44rem] text-sm">
        <thead>
          <tr className="border-y border-ink-100 bg-sand-50 text-left text-xs text-ink-500">
            <th className="px-5 py-2.5 font-medium sm:px-6">{p.inv.product}</th>
            <th className="px-3 py-2.5 text-right font-medium">{p.inv.received}</th>
            <th className="px-3 py-2.5 text-right font-medium">{p.inv.sold}</th>
            <th className="px-3 py-2.5 text-right font-medium">{p.inv.inStock}</th>
            <th className="px-3 py-2.5 text-right font-medium">{p.inv.display}</th>
            <th className="w-40 px-3 py-2.5 font-medium">{p.inv.sellThrough}</th>
            <th className="px-5 py-2.5 font-medium sm:px-6">{p.inv.status}</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((i) => {
            const pct = Math.round((i.sold / i.received) * 100);
            return (
              <tr key={i.sku} className="border-b border-ink-100 last:border-0 hover:bg-sand-50/60">
                <td className="px-5 py-3.5 sm:px-6">
                  <span className="block font-medium text-ink-950">{loc(i.name)}</span>
                  <span className="font-mono text-xs text-ink-400">{i.sku}</span>
                </td>
                <td className="px-3 py-3.5 text-right tabular-nums text-ink-600">{num(i.received)}</td>
                <td className="px-3 py-3.5 text-right tabular-nums text-ink-900">{num(i.sold)}</td>
                <td className="px-3 py-3.5 text-right font-semibold tabular-nums text-ink-950">{num(i.inStock)}</td>
                <td className="px-3 py-3.5 text-right tabular-nums text-ink-600">{i.onDisplay}</td>
                <td className="px-3 py-3.5">
                  <span className="flex items-center gap-2.5">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                      <span className="block h-full rounded-full bg-ink-600" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="w-9 text-right text-xs tabular-nums text-ink-700">{pct}%</span>
                  </span>
                </td>
                <td className="px-5 py-3.5 sm:px-6">
                  <StockStatus status={i.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const demoList = (limit?: number) => (
    <ul className="divide-y divide-ink-100">
      {demos.slice(0, limit).map((d) => (
        <li key={d.title.en} className="flex gap-4 py-4 first:pt-0 last:pb-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-ink-700">
            <Presentation className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-medium text-ink-700">{loc(d.date)}</span>
              <span className={`badge ${d.status === "confirmed" ? "bg-emerald-50 text-emerald-700" : "bg-ink-100 text-ink-600"}`}>{p.demos.statuses[d.status]}</span>
            </p>
            <p className="mt-1 text-[15px] font-medium leading-snug text-ink-950">{loc(d.title)}</p>
            <p className="mt-0.5 text-sm text-ink-500">{loc(d.audience)}</p>
          </div>
        </li>
      ))}
    </ul>
  );

  const insightCards = (limit?: number) =>
    insights.slice(0, limit).map((ins) => (
      <article key={ins.title.en} className="card card-hover flex flex-col p-6">
        <span className="badge self-start bg-forest-900 text-white">{loc(ins.tag)}</span>
        <h3 className="mt-4 text-base font-semibold leading-snug text-ink-950">{loc(ins.title)}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{loc(ins.body)}</p>
        <p className="mt-4 border-t border-ink-100 pt-3 text-xs text-ink-400">
          {p.insights.source}: {loc(ins.source)}
        </p>
      </article>
    ));

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-sand-100">
      {/* Account bar */}
      <div className="border-b border-ink-100 bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs text-ink-500">
              {p.signedInAs} <span className="truncate font-mono text-ink-700">{user?.email}</span>
            </p>
            <h1 className="mt-1 text-xl font-semibold text-ink-950 sm:text-2xl">{loc(portalAccount.company)}</h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-ink-600">
              <span className="badge bg-gold-300/40 text-gold-700">
                {p.model}: {loc(portalAccount.model)}
              </span>
              <SampleTag label={t.common.sampleData} />
            </p>
          </div>
          <button type="button" onClick={signOut} className="btn btn-sm btn-outline">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            {p.signOut}
          </button>
        </div>
        <div className="container-page">
          <div role="tablist" aria-label={t.common.portal} className="-mb-px flex gap-1 overflow-x-auto">
            {(Object.keys(tabIcons) as Tab[]).map((key) => {
              const Icon = tabIcons[key];
              const on = tab === key;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  onClick={() => setTab(key)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-3 text-sm font-medium transition ${
                    on ? "border-brand-500 text-ink-950" : "border-transparent text-ink-500 hover:text-ink-900"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {p.tabs[key]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container-page space-y-5 py-7" role="tabpanel">
        {tab === "overview" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.label} className={`rounded-2xl p-5 shadow-card ${k.accent ? "bg-forest-900 text-white" : "border border-ink-100 bg-white"}`}>
                  <p className={`flex items-center gap-2 text-[13px] font-medium ${k.accent ? "text-ink-300" : "text-ink-500"}`}>
                    <k.Icon className={`h-4 w-4 ${k.accent ? "text-gold-400" : "text-ink-400"}`} aria-hidden="true" />
                    {k.label}
                  </p>
                  <p className={`mt-3 text-3xl font-semibold tabular-nums tracking-tight ${k.accent ? "text-white" : "text-ink-950"}`}>{k.value}</p>
                  <p className={`mt-1 text-xs ${k.accent ? "text-ink-300" : "text-ink-500"}`}>{k.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              <Panel className="lg:col-span-2">
                <SalesChart />
              </Panel>
              <Panel
                title={p.payout.title}
                sub={p.payout.sub}
                action={
                  <button type="button" onClick={() => setTab("payouts")} className="rounded text-[13px] font-semibold text-forest-700 hover:text-forest-600">
                    {p.payout.statement} →
                  </button>
                }
              >
                <PayoutMeter paid={paid} owed={owed} />
                <ul className="mt-5 space-y-2.5 border-t border-ink-100 pt-4 text-sm">
                  {payouts.slice(0, 3).map((x) => (
                    <li key={x.id} className="flex items-center justify-between gap-3">
                      <span className="text-ink-700">{loc(x.period)}</span>
                      <span className="flex items-center gap-3">
                        <span className="tabular-nums font-medium text-ink-950">{rmb(x.amountRmb)}</span>
                        <PayoutStatus status={x.status} />
                      </span>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              <Panel title={p.restock} sub={p.inv.sub}>
                <ul className="space-y-3">
                  {alerts.map((i) => (
                    <li key={i.sku} className="flex items-center justify-between gap-3 rounded-xl bg-sand-50 p-3.5">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-ink-950">{loc(i.name)}</span>
                        <span className="text-xs text-ink-500">
                          {p.inv.inStock}: <span className="tabular-nums font-semibold text-ink-800">{num(i.inStock)}</span>
                        </span>
                      </span>
                      <StockStatus status={i.status} />
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => setTab("inventory")} className="mt-4 rounded text-[13px] font-semibold text-forest-700 hover:text-forest-600">
                  {p.tabs.inventory} →
                </button>
              </Panel>
              <Panel title={p.demos.title} sub={p.demos.sub} className="lg:col-span-2">
                {demoList(2)}
                <button type="button" onClick={() => setTab("demos")} className="mt-4 rounded text-[13px] font-semibold text-forest-700 hover:text-forest-600">
                  {p.demos.formTitle} →
                </button>
              </Panel>
            </div>

            <div>
              <h2 className="mb-4 mt-3 text-base font-semibold text-ink-950">{p.insights.title}</h2>
              <div className="grid gap-5 md:grid-cols-2">{insightCards(2)}</div>
            </div>
          </>
        )}

        {tab === "inventory" && (
          <Panel
            title={p.inv.title}
            sub={p.inv.sub}
            action={
              checkRequested ? (
                <span role="status" className="flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {p.inv.checkRequested}
                </span>
              ) : (
                <button type="button" onClick={() => setCheckRequested(true)} className="btn btn-sm btn-outline">
                  <Video className="h-4 w-4" aria-hidden="true" />
                  {p.inv.requestCheck}
                </button>
              )
            }
          >
            {inventoryTable}
          </Panel>
        )}

        {tab === "payouts" && (
          <div className="grid gap-5 lg:grid-cols-3">
            <Panel title={p.payout.title} sub={p.payout.sub}>
              <PayoutMeter paid={paid} owed={owed} />
              <p className="mt-5 border-t border-ink-100 pt-4 text-xs leading-relaxed text-ink-500">
                {fmt(p.payout.fx, { rate: portalAccount.fx.rwfPerRmb, share: Math.round(portalAccount.share * 100) })}
              </p>
            </Panel>
            <Panel title={p.payout.statement} className="lg:col-span-2">
              <div className="-mx-5 overflow-x-auto sm:-mx-6">
                <table className="w-full min-w-[32rem] text-sm">
                  <thead>
                    <tr className="border-y border-ink-100 bg-sand-50 text-left text-xs text-ink-500">
                      <th className="px-5 py-2.5 font-medium sm:px-6">{p.payout.period}</th>
                      <th className="px-3 py-2.5 text-right font-medium">{p.payout.amount}</th>
                      <th className="px-3 py-2.5 font-medium">{p.payout.status}</th>
                      <th className="px-5 py-2.5 sm:px-6" />
                    </tr>
                  </thead>
                  <tbody>
                    {payouts.map((x) => (
                      <tr key={x.id} className="border-b border-ink-100 last:border-0">
                        <td className="px-5 py-3.5 sm:px-6">
                          <span className="block font-medium text-ink-950">{loc(x.period)}</span>
                          <span className="font-mono text-xs text-ink-400">{x.id}</span>
                        </td>
                        <td className="px-3 py-3.5 text-right font-semibold tabular-nums text-ink-950">{rmb(x.amountRmb)}</td>
                        <td className="px-3 py-3.5">
                          <PayoutStatus status={x.status} />
                          <span className="mt-1 block text-xs text-ink-500">{loc(x.date)}</span>
                        </td>
                        <td className="px-5 py-3.5 text-right sm:px-6">
                          <button
                            type="button"
                            disabled={x.status === "accruing"}
                            title={t.form.prototypeNote}
                            className="inline-flex items-center gap-1.5 rounded-md border border-ink-200 px-2.5 py-1.5 text-xs font-semibold text-ink-700 transition hover:border-ink-400 disabled:opacity-40"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            {p.payout.download}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </div>
        )}

        {tab === "insights" && (
          <>
            <div>
              <h2 className="text-base font-semibold text-ink-950">{p.insights.title}</h2>
              <p className="text-sm text-ink-500">{p.insights.sub}</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">{insightCards()}</div>
          </>
        )}

        {tab === "demos" && (
          <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            <Panel title={p.demos.title} sub={p.demos.sub} className="self-start">
              {demoList()}
            </Panel>
            <Panel title={p.demos.formTitle} sub={p.demos.formSub}>
              <SimpleForm
                id="demo"
                kind="demo"
                submitLabel={p.demos.submit}
                successTitle={p.demos.successTitle}
                successBody={p.demos.successBody}
                fields={[
                  { name: "product", label: p.demos.product, type: "select", required: true, options: inventory.map((i) => loc(i.name)) },
                  { name: "type", label: p.demos.type, type: "select", required: true, options: p.demos.types },
                  { name: "date", label: p.demos.date, type: "date", required: true },
                  { name: "staff", label: p.demos.staff, type: "select", options: p.demos.staffOpts },
                  { name: "notes", label: p.demos.notes, type: "textarea", placeholder: p.demos.notesPh },
                ]}
              />
            </Panel>
          </div>
        )}

        <p className="pt-2 text-center text-xs text-ink-400">{t.common.sampleNote}</p>
      </div>
    </div>
  );
}

export function PortalView() {
  const { user } = useAuth();
  return user ? <Dashboard /> : <Login />;
}
