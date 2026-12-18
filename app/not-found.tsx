"use client";

import Link from "next/link";
import { useI18n } from "@/i18n";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="h-section mt-3 text-ink-950">{t.notFound.title}</h1>
      <p className="lead mt-3">{t.notFound.body}</p>
      <Link href="/" className="btn btn-dark mt-8">
        {t.notFound.cta}
      </Link>
    </section>
  );
}
