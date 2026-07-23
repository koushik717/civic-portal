import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  /** Query param name, defaults to "page" */
  param?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  param = "page",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const makeHref = (p: number) =>
    p === 1 ? basePath : `${basePath}?${param}=${p}`;

  // Build page number list with ellipsis
  const pages: (number | "…")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3)  pages.push("…");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("…");
    pages.push(totalPages);
  }

  return (
    <nav aria-label="Pagination navigation" className="flex items-center justify-center gap-1 mt-10">

      {/* Prev */}
      {currentPage > 1 ? (
        <Link
          href={makeHref(currentPage - 1)}
          rel="prev"
          aria-label="Go to previous page"
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-600
                     hover:text-civic-600 hover:bg-slate-100 rounded-lg transition-colors
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Prev
        </Link>
      ) : (
        <span
          aria-disabled="true"
          aria-label="Previous page (unavailable)"
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-300 cursor-not-allowed"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Prev
        </span>
      )}

      {/* Pages */}
      {pages.map((p, idx) =>
        p === "…" ? (
          <span key={`ellipsis-${idx}`} className="px-2 py-2 text-slate-400 text-sm select-none" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={makeHref(p as number)}
            aria-label={`Go to page ${p}`}
            aria-current={p === currentPage ? "page" : undefined}
            className={[
              "w-9 h-9 flex items-center justify-center text-sm font-medium rounded-lg transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600",
              p === currentPage
                ? "bg-civic-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-civic-600",
            ].join(" ")}
          >
            {p}
          </Link>
        )
      )}

      {/* Next */}
      {currentPage < totalPages ? (
        <Link
          href={makeHref(currentPage + 1)}
          rel="next"
          aria-label="Go to next page"
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-600
                     hover:text-civic-600 hover:bg-slate-100 rounded-lg transition-colors
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600"
        >
          Next
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          aria-label="Next page (unavailable)"
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-300 cursor-not-allowed"
        >
          Next
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      )}
    </nav>
  );
}
