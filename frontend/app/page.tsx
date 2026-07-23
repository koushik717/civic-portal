import type { Metadata } from "next";
import Image from "next/image";
import Link  from "next/link";
import { queryWP }              from "@/lib/apollo-client";
import { GET_HOMEPAGE_DATA }    from "@/lib/graphql/queries";
import type { CityService, Post } from "@/types/wordpress";
import Badge  from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card   from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to the City of Riverside Civic Portal. Find city services, contact departments, and stay up to date with local news.",
  openGraph: {
    title:       "City of Riverside — Civic Portal",
    description: "Your gateway to city services, departments, and community resources.",
  },
};

function GovernmentOrgSchema() {
  const schema = {
    "@context":    "https://schema.org",
    "@type":       "GovernmentOrganization",
    name:          "City of Riverside",
    url:           "https://civic-portal.vercel.app",
    description:   "Municipal government of the City of Riverside, California.",
    address: {
      "@type":         "PostalAddress",
      streetAddress:   "3900 Main Street",
      addressLocality: "Riverside",
      addressRegion:   "CA",
      postalCode:      "92522",
      addressCountry:  "US",
    },
    telephone: "+1-555-300-1000",
    email:     "info@riverside.gov",
    areaServed: { "@type": "City", name: "Riverside" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

const FALLBACK_SERVICES: CityService[] = [
  { id: "1", databaseId: 1, title: "Pothole Reporting",          slug: "pothole-reporting",  excerpt: "<p>Report potholes and road damage online.</p>",               serviceCategories: { nodes: [{ name: "Public Works",      slug: "public-works" }] } },
  { id: "2", databaseId: 2, title: "Building Permit Application", slug: "building-permit",    excerpt: "<p>Apply for residential or commercial building permits.</p>",  serviceCategories: { nodes: [{ name: "Planning & Zoning", slug: "planning-zoning" }] } },
  { id: "3", databaseId: 3, title: "Water Bill Payment",          slug: "water-bill-payment", excerpt: "<p>Pay your water and sewer bill online.</p>",                  serviceCategories: { nodes: [{ name: "Finance & Budget",  slug: "finance-budget" }] } },
  { id: "4", databaseId: 4, title: "Park Facility Reservation",   slug: "park-reservation",   excerpt: "<p>Reserve a park pavilion or sports field.</p>",               serviceCategories: { nodes: [{ name: "Parks & Recreation",slug: "parks-recreation" }] } },
  { id: "5", databaseId: 5, title: "Business License Renewal",    slug: "business-license",   excerpt: "<p>Renew your city business license annually.</p>",             serviceCategories: { nodes: [{ name: "Finance & Budget",  slug: "finance-budget" }] } },
  { id: "6", databaseId: 6, title: "Tree Trimming Request",       slug: "tree-trimming",       excerpt: "<p>Request city-owned tree trimming near sidewalks.</p>",       serviceCategories: { nodes: [{ name: "Public Works",      slug: "public-works" }] } },
];

const FALLBACK_POSTS: Post[] = [
  { id: "1", databaseId: 1, title: "City Council Approves 2025 Infrastructure Plan",  slug: "infrastructure-plan", date: "2025-01-15", excerpt: "<p>The council approved a $42 million infrastructure improvement plan.</p>" },
  { id: "2", databaseId: 2, title: "New Community Center Opens in East Riverside",     slug: "community-center",    date: "2025-02-01", excerpt: "<p>The 12,000 sq ft facility features a gym, computer lab, and senior lounge.</p>" },
  { id: "3", databaseId: 3, title: "Online Permit Portal Launches — Apply from Home",  slug: "permit-portal",       date: "2025-03-10", excerpt: "<p>Residents can now apply for building permits entirely online.</p>" },
];

const categoryIcons: Record<string, string> = {
  "public-works":     "🔧",
  "planning-zoning":  "📋",
  "finance-budget":   "💳",
  "parks-recreation": "🌳",
  "police":           "🚔",
  "default":          "🏛️",
};

function getIcon(service: CityService): string {
  const slug = service.serviceCategories?.nodes?.[0]?.slug ?? "default";
  return categoryIcons[slug] ?? categoryIcons["default"];
}

function stripHtml(html: string = "") {
  return html.replace(/<[^>]+>/g, "");
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
}

interface HomepageData {
  cityServices?: { nodes: CityService[] };
  posts?:        { nodes: Post[] };
  generalSettings?: { title: string };
}

export default async function HomePage() {
  let services: CityService[] = FALLBACK_SERVICES;
  let posts:    Post[]        = FALLBACK_POSTS;

  try {
    const data = await queryWP<HomepageData>(GET_HOMEPAGE_DATA);
    if (data?.cityServices?.nodes?.length) services = data.cityServices.nodes;
    if (data?.posts?.nodes?.length)         posts    = data.posts.nodes;
  } catch { /* WordPress offline */ }

  return (
    <>
      <GovernmentOrgSchema />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-hero-pattern text-white"
        aria-label="Welcome to Civic Portal"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "32px 32px" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl animate-slide-up">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 mb-5">
              🏛️ Official City of Riverside Website
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5">
              Your City.{" "}
              <span className="text-amber-400">Your Services.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl">
              Access city services, connect with departments, and stay informed
              about Riverside&rsquo;s latest news and announcements — all in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                href="/services"
                size="lg"
                variant="primary"
                className="!bg-amber-500 hover:!bg-amber-400 !text-slate-900 font-bold"
              >
                Browse All Services →
              </Button>
              <Button href="/contact" size="lg" variant="secondary" className="!bg-white/10 !border-white/30 !text-white hover:!bg-white/20">
                Contact City Hall
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 64" className="w-full" preserveAspectRatio="none" height="64">
            <path d="M0,48 C240,80 480,16 720,48 C960,80 1200,16 1440,48 L1440,64 L0,64 Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="services-heading">
        <div className="text-center mb-12">
          <h2 id="services-heading" className="text-3xl font-bold text-slate-900 mb-3">City Services</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Find the service you need quickly, or{" "}
            <Link href="/services" className="text-civic-600 underline hover:text-civic-700">browse the full directory</Link>.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="City service highlights" role="list">
          {services.map((service) => (
            <li key={service.id}>
              <Card interactive as="div" className="h-full">
                <Link
                  href={`/services#${service.slug}`}
                  className="block p-5 h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-600 rounded-xl"
                  aria-label={`${service.title} — ${service.serviceCategories?.nodes?.[0]?.name ?? ""}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-civic-50 flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-civic-100 transition-colors" aria-hidden="true">
                      {getIcon(service)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-civic-600 transition-colors leading-snug">{service.title}</h3>
                      {service.serviceCategories?.nodes?.[0] && (
                        <Badge variant="primary" size="sm" className="mb-2">{service.serviceCategories.nodes[0].name}</Badge>
                      )}
                      {service.excerpt && (
                        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{stripHtml(service.excerpt)}</p>
                      )}
                    </div>
                  </div>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
        <div className="text-center mt-10">
          <Button href="/services" variant="secondary" size="lg">View All City Services →</Button>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-civic-600" aria-label="City of Riverside at a glance">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {[
              { label: "Residents Served", value: "320K+" },
              { label: "City Services",    value: "200+"  },
              { label: "Departments",      value: "25"    },
              { label: "Years of Service", value: "142"   },
            ].map(({ label, value }) => (
              <div key={label}>
                <dt className="text-blue-200 text-sm font-medium">{label}</dt>
                <dd className="text-3xl sm:text-4xl font-black mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── News ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="news-heading">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 id="news-heading" className="text-3xl font-bold text-slate-900 mb-1">Latest News</h2>
            <p className="text-slate-500">Announcements and updates from City Hall</p>
          </div>
          <Link href="/news" className="text-sm font-semibold text-civic-600 hover:text-civic-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded" aria-label="View all news articles">
            View all →
          </Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list" aria-label="Recent news articles">
          {posts.map((post) => (
            <li key={post.id}>
              <article>
                <Card interactive as="div" className="h-full">
                  <Link href={`/news/${post.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-600 rounded-xl" aria-labelledby={`news-title-${post.databaseId}`}>
                    <div className="h-1.5 bg-gradient-to-r from-civic-600 to-civic-400 rounded-t-xl" aria-hidden="true" />
                    <div className="p-5">
                      <time dateTime={post.date} className="text-xs text-slate-400 font-medium block mb-2">{formatDate(post.date)}</time>
                      <h3 id={`news-title-${post.databaseId}`} className="font-bold text-slate-900 leading-snug mb-2 line-clamp-2">{post.title}</h3>
                      {post.excerpt && (
                        <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed">{stripHtml(post.excerpt)}</p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-civic-600">
                        Read more <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                      </span>
                    </div>
                  </Link>
                </Card>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* ── CTA ── */}
      <section className="bg-slate-900 text-white" aria-label="Contact City Hall call to action">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="text-3xl font-bold mb-3">Can&rsquo;t find what you&rsquo;re looking for?</h2>
          <p className="text-slate-400 text-lg mb-7 max-w-lg mx-auto">Our team is here Monday through Friday, 8 am to 5 pm.</p>
          <Button href="/contact" size="lg" className="!bg-amber-500 hover:!bg-amber-400 !text-slate-900 font-bold">Contact City Hall</Button>
        </div>
      </section>
    </>
  );
}
