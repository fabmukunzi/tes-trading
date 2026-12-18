"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, X } from "lucide-react";
import { useI18n } from "@/i18n";
import { site } from "@/data/site";
import { QrPlaceholder } from "@/components/ui/QrPlaceholder";

export function FloatingContact() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label={t.float.title}
          className="w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-lift"
        >
          <div className="bg-forest-900 px-5 py-4 text-white">
            <p className="text-sm font-semibold">{t.float.title}</p>
          </div>
          <div className="space-y-4 p-5">
            <div className="flex items-center gap-4">
              <QrPlaceholder size={84} label={t.float.qrNote} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink-900">{t.float.wechat}</p>
                <p className="text-xs text-ink-500">{t.float.wechatHint}</p>
                <p className="mt-1.5 break-all font-mono text-sm text-ink-800">{site.wechatId}</p>
              </div>
            </div>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-ink-950 px-4 py-3 text-white transition hover:bg-brand-600"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold">{t.float.whatsapp}</span>
                <span className="block text-xs text-white/85">{t.float.whatsappHint}</span>
              </span>
            </a>
            <a
              href={`mailto:${site.email.manufacturers}`}
              className="flex items-center gap-2 text-sm font-medium text-ink-700 hover:text-ink-950"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="break-all">{site.email.manufacturers}</span>
            </a>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t.common.close : t.float.label}
        className="inline-flex h-14 items-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-400"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">{open ? t.common.close : t.float.label}</span>
      </button>
    </div>
  );
}
