import Link from "next/link";

const footerLinks = {
  "City Services": [
    { label: "Pay a Bill",        href: "/services" },
    { label: "Apply for Permit",  href: "/services" },
    { label: "Report an Issue",   href: "/services" },
    { label: "Recreation",        href: "/services" },
  ],
  "Departments": [
    { label: "Public Works",      href: "/departments/public-works" },
    { label: "Parks & Recreation",href: "/departments/parks-recreation" },
    { label: "Planning & Zoning", href: "/departments/planning-zoning" },
    { label: "Police Department", href: "/departments/police" },
  ],
  "City Hall": [
    { label: "News & Announcements", href: "/news" },
    { label: "City Council",          href: "/contact" },
    { label: "Contact Us",            href: "/contact" },
    { label: "Departments Directory", href: "/departments" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-civic-600 flex items-center justify-center text-white font-black text-xl" aria-hidden="true">
                C
              </div>
              <div>
                <div className="font-bold text-white text-sm">Civic Portal</div>
                <div className="text-xs text-slate-400">City of Riverside</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Your online gateway to city services, departments, and community
              information. Serving Riverside residents 24/7.
            </p>
            <address className="text-sm text-slate-400 not-italic space-y-1">
              <p>3900 Main Street</p>
              <p>Riverside, CA 92522</p>
              <p>
                <a
                  href="tel:+15553001000"
                  className="hover:text-white transition-colors focus-visible:text-white underline"
                  aria-label="Call City Hall at (555) 300-1000"
                >
                  (555) 300-1000
                </a>
              </p>
            </address>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <nav key={heading} aria-label={`${heading} links`}>
              <h2 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
                {heading}
              </h2>
              <ul className="space-y-2.5" role="list">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-slate-400 hover:text-white transition-colors focus-visible:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {year} City of Riverside. All rights reserved.
          </p>
          <nav aria-label="Legal links" className="flex gap-4">
            <Link href="/contact" className="hover:text-slate-300 transition-colors focus-visible:text-slate-200">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors focus-visible:text-slate-200">
              Accessibility
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors focus-visible:text-slate-200">
              Sitemap
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
