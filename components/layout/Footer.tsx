"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { useI18n } from "@/i18n";
import { site } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  const { t, loc } = useI18n();
  const f = t.footer;
  const cols = [
    {
      title: f.manufacturers,
      links: [
        { href: "/#how-it-works", label: f.links.how },
        { href: "/manufacturers#models", label: f.links.models },
        { href: "/manufacturers#settlement", label: f.links.settlement },
        { href: "/apply", label: f.links.apply },
        { href: "/portal", label: f.links.portal },
      ],
    },
    {
      title: f.buyers,
      links: [
        { href: "/buyers", label: f.links.catalogue },
        { href: "/buyers#visit", label: f.links.visit },
        { href: "/buyers#enquiry", label: f.links.wholesale },
      ],
    },
    {
      title: f.company,
      links: [
        { href: "/showroom", label: t.nav.showroom },
        { href: "/about", label: t.nav.about },
        { href: "/contact", label: t.nav.contact },
      ],
    },
  ];

  return (
    <footer className="bg-forest-950 text-white/70">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{f.tagline}</p>
          <ul className="mt-5 space-y-2 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
              {loc(site.offices.kigali.address)}
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
              <a href={`mailto:${site.email.manufacturers}`} className="break-all hover:text-white">
                {site.email.manufacturers}
              </a>
            </li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-semibold text-white">{c.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. {f.rights}
          </p>
          <p className="max-w-xl sm:text-right">{f.prototype}</p>
        </div>
      </div>
    </footer>
  );
}
