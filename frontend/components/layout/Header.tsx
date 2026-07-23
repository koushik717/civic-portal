"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home",        href: "/" },
  { label: "Departments", href: "/departments" },
  { label: "Services",    href: "/services" },
  { label: "News",        href: "/news" },
  { label: "Contact",     href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const pathname  = usePathname();
  const menuRef   = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Keyboard trap for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const el = menuRef.current;
    if (!el) return;
    const focusable = el.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    const trap = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab") {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", trap);
    first?.focus();
    return () => document.removeEventListener("keydown", trap);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white border-b border-slate-200 transition-shadow duration-200 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
      role="banner"
    >
      {/* ── Alert banner ── */}
      <div className="bg-civic-600 text-white text-sm py-1.5 px-4 text-center">
        <span aria-live="polite">
          🏛️ &nbsp;City offices close at 3 pm on Fridays — &nbsp;
          <Link href="/news" className="underline font-medium hover:text-amber-300 transition-colors">
            See all announcements
          </Link>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Civic Portal — Return to homepage"
          >
            <div
              className="w-9 h-9 rounded-lg bg-civic-600 flex items-center justify-center text-white font-black text-lg group-hover:bg-civic-700 transition-colors"
              aria-hidden="true"
            >
              C
            </div>
            <div>
              <div className="font-bold text-slate-900 leading-tight text-sm sm:text-base">
                Civic Portal
              </div>
              <div className="text-xs text-slate-500 leading-tight hidden sm:block">
                City of Riverside
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:flex">
            <ul className="flex items-center gap-1" role="list">
              {navItems.map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? "bg-civic-50 text-civic-600 font-semibold"
                          : "text-slate-600 hover:text-civic-600 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Contact City Hall
            </Link>

            {/* Mobile hamburger */}
            <button
              ref={toggleRef}
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-md text-slate-600 hover:text-civic-600 hover:bg-slate-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true" strokeWidth={2}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="md:hidden border-t border-slate-200 bg-white animate-slide-down"
        >
          <nav aria-label="Mobile navigation">
            <ul className="px-4 py-3 flex flex-col gap-1" role="list">
              {navItems.map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? "bg-civic-50 text-civic-600 font-semibold"
                          : "text-slate-700 hover:bg-slate-50 hover:text-civic-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2 border-t border-slate-100 mt-1">
                <Link
                  href="/contact"
                  className="block bg-amber-500 text-white text-sm font-semibold px-4 py-2.5 rounded-lg text-center hover:bg-amber-600 transition-colors"
                >
                  Contact City Hall
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
