"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, LogIn, Menu, X } from "lucide-react";
import { useI18n } from "@/i18n";
import { useAuth } from "@/lib/auth";
import { Logo } from "./Logo";
import { LangToggle } from "./LangToggle";

/**
 * Floating pill header. On the home page it sits over the hero photo as frosted glass
 * (the hero pulls itself up underneath by the header height, 84px) and turns solid on scroll.
 */
export function Header() {
  const { t } = useI18n();
  const { user } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: "/manufacturers", label: t.nav.manufacturers },
    { href: "/buyers", label: t.nav.buyers },
    { href: "/showroom", label: t.nav.showroom },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const onBuyerPage = pathname.startsWith("/buyers");
  const glass = pathname === "/" && !scrolled && !open;
  const PortalIcon = user ? LayoutDashboard : LogIn;
  const portalLabel = user ? t.common.portal : t.common.portalLogin;

  return (
    <header className="sticky top-0 z-40 px-3 pb-2 pt-4 sm:px-5">
      <div
        className={`mx-auto flex h-[60px] max-w-page items-center gap-4 rounded-full border pl-5 pr-2.5 backdrop-blur-md transition-colors duration-300 ${
          glass ? "border-white/20 bg-white/15 text-white" : "border-ink-200 bg-white/95 text-ink-950 shadow-[0_12px_32px_-18px_rgba(17,17,18,0.3)]"
        }`}
      >
        <Link href="/" aria-label={t.nav.home} className="mr-2 rounded-md">
          <Logo light={glass} />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition ${
                glass
                  ? "text-white/90 hover:bg-white/15 hover:text-white"
                  : isActive(l.href)
                    ? "bg-forest-100 font-medium text-forest-700"
                    : "text-ink-700 hover:bg-ink-100 hover:text-ink-950"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LangToggle dark={glass} />
          <Link href="/portal" className={`btn btn-sm hidden whitespace-nowrap md:inline-flex ${glass ? "btn-ghost-dark" : "btn-outline"}`}>
            <PortalIcon className="h-4 w-4" aria-hidden="true" />
            <span className="lg:hidden xl:inline">{portalLabel}</span>
            <span className="sr-only lg:not-sr-only xl:hidden">{t.common.portal}</span>
          </Link>
          <Link
            href="/apply"
            className={`btn btn-sm hidden whitespace-nowrap sm:inline-flex ${glass ? "bg-white text-forest-900 hover:bg-ink-100" : "btn-primary"}`}
          >
            {t.common.applyNow}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.nav.menu}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${glass ? "border-white/30" : "border-ink-200"}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-page rounded-[1.75rem] border border-ink-200 bg-white p-4 shadow-lift lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-2xl px-4 py-3 text-base font-medium ${isActive(l.href) ? "bg-forest-100 text-forest-700" : "text-ink-900"}`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2 border-t border-ink-200 pt-4 sm:grid-cols-2">
              <Link href="/apply" className="btn btn-primary">
                {t.common.applyNow}
              </Link>
              <Link href="/portal" className="btn btn-outline">
                <PortalIcon className="h-4 w-4" aria-hidden="true" />
                {portalLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}

      {onBuyerPage && !open && !scrolled && (
        <p className="mx-auto mt-2 w-fit max-w-full rounded-full bg-white/95 px-4 py-1 text-center text-[11px] text-ink-600 shadow-card">{t.common.buyerLangNote}</p>
      )}
    </header>
  );
}
