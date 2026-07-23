"use client";

import { useState, useMemo, useId } from "react";
import Link from "next/link";
import type { CityService, ServiceCategory } from "@/types/wordpress";
import SearchInput from "@/components/ui/SearchInput";
import Badge from "@/components/ui/Badge";
import Card  from "@/components/ui/Card";

interface ServicesClientProps {
  services:   CityService[];
  categories: ServiceCategory[];
}

function stripHtml(html = "") {
  return html.replace(/<[^>]+>/g, "");
}

const categoryIcons: Record<string, string> = {
  "public-works":     "🔧",
  "planning":         "📋",
  "planning-zoning":  "📋",
  "finance":          "💳",
  "finance-budget":   "💳",
  "parks-rec":        "🌳",
  "parks-recreation": "🌳",
  "police":           "🚔",
  "police-department":"🚔",
  "city-clerk":       "📜",
  "default":          "🏛️",
};

function getIcon(category: string) {
  return categoryIcons[category] ?? categoryIcons["default"];
}

export default function ServicesClient({ services, categories }: ServicesClientProps) {
  const [query,    setQuery]    = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const filterGroupId = useId();

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return services.filter((s) => {
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        stripHtml(s.excerpt ?? "").toLowerCase().includes(q) ||
        s.serviceCategories?.nodes?.some((c) => c.name.toLowerCase().includes(q));

      const matchesCat =
        !selected ||
        s.serviceCategories?.nodes?.some((c) => c.slug === selected);

      return matchesQuery && matchesCat;
    });
  }, [services, query, selected]);

  return (
    <>
      {/* Search + filter toolbar */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-30" role="search" aria-label="Services search">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchInput
              label="Search services"
              hideLabel
              placeholder="Search services…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              className="flex-1"
              aria-controls="services-list"
              aria-describedby="results-count"
            />

            {/* Category filter */}
            <div role="group" aria-labelledby={filterGroupId}>
              <span id={filterGroupId} className="sr-only">Filter by category</span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-pressed={selected === null}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 ${
                    selected === null
                      ? "bg-civic-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelected(selected === cat.slug ? null : cat.slug)}
                    aria-pressed={selected === cat.slug}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 ${
                      selected === cat.slug
                        ? "bg-civic-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat.name}
                    {cat.count ? (
                      <span className="ml-1.5 text-xs opacity-75">({cat.count})</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p
          id="results-count"
          className="text-sm text-slate-500 mb-6"
          aria-live="polite"
          aria-atomic="true"
        >
          {filtered.length === services.length
            ? `Showing all ${services.length} services`
            : `${filtered.length} of ${services.length} services`}
          {selected ? ` in "${categories.find((c) => c.slug === selected)?.name}"` : ""}
          {query ? ` matching "${query}"` : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4" aria-hidden="true">🔍</p>
            <h2 className="text-xl font-bold text-slate-800 mb-2">No services found</h2>
            <p className="text-slate-500">Try adjusting your search or filter.</p>
            <button
              type="button"
              onClick={() => { setQuery(""); setSelected(null); }}
              className="mt-4 text-civic-600 hover:underline text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul
            id="services-list"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
            aria-label="City services"
            role="list"
          >
            {filtered.map((service) => {
              const catSlug = service.serviceCategories?.nodes?.[0]?.slug ?? "default";
              const catName = service.serviceCategories?.nodes?.[0]?.name;
              return (
                <li key={service.id} id={service.slug}>
                  <article>
                    <Card interactive as="div" className="h-full">
                      <div className="p-5 h-full flex flex-col">
                        <div className="flex items-start gap-4 mb-3">
                          <div
                            className="w-11 h-11 rounded-xl bg-civic-50 flex items-center justify-center text-2xl flex-shrink-0"
                            aria-hidden="true"
                          >
                            {getIcon(catSlug)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h2 className="font-semibold text-slate-900 leading-snug mb-1">
                              {service.title}
                            </h2>
                            {catName && (
                              <Badge variant="primary" size="sm">{catName}</Badge>
                            )}
                          </div>
                        </div>

                        {service.excerpt && (
                          <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 flex-1">
                            {stripHtml(service.excerpt)}
                          </p>
                        )}

                        <Link
                          href="/contact"
                          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-civic-600
                                     hover:text-civic-700 transition-colors
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded"
                          aria-label={`Get help with ${service.title}`}
                        >
                          Get help
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </Card>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
