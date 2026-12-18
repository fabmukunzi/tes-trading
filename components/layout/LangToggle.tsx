"use client";

import { useI18n, type Lang } from "@/i18n";

const options: { value: Lang; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "zh", label: "中文" },
];

export function LangToggle({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language / 语言" className={`inline-flex rounded-full p-0.5 transition-colors ${dark ? "bg-white/15" : "bg-ink-100"} ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setLang(o.value)}
          aria-pressed={lang === o.value}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
            lang === o.value ? "bg-white text-ink-950 shadow-card" : dark ? "text-white/80 hover:text-white" : "text-ink-500 hover:text-ink-950"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
