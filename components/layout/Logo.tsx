import { site } from "@/data/site";

/** Placeholder wordmark until the real TES logo is supplied. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#D0312D" />
        <path d="M9 10.5h14M16 10.5V23" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
        <rect x="9" y="24.5" width="14" height="2.2" rx="1.1" fill="#FFFFFF" opacity="0.75" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[19px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink-950"}`}>{site.shortName}</span>
        <span className={`mt-1 whitespace-nowrap text-[10px] font-medium ${light ? "text-white/70" : "text-ink-500"}`}>Trading International</span>
      </span>
    </span>
  );
}
