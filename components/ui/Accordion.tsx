"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

/** FAQ list: soft pill rows, the open one turns deep green. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const Icon = isOpen ? Minus : Plus;
        return (
          <div key={i} className={`rounded-[1.75rem] transition-colors duration-300 ${isOpen ? "bg-brand-500 text-white" : "bg-sand-100 text-ink-950 hover:bg-sand-200"}`}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="flex w-full items-center justify-between gap-4 rounded-[1.75rem] px-6 py-5 text-left text-[15px] font-semibold sm:px-7"
              >
                {item.q}
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-white text-brand-600" : "border border-ink-300 text-ink-600"}`}>
                  <Icon className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl px-6 pb-6 text-sm leading-relaxed text-white/90 sm:px-7">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
