import type { Metadata } from "next";
import Link from "next/link";
import { queryWP }           from "@/lib/apollo-client";
import { GET_POSTS_PAGINATED } from "@/lib/graphql/queries";
import type { Post }           from "@/types/wordpress";
import Card       from "@/components/ui/Card";
import Badge      from "@/components/ui/Badge";
import Pagination from "@/components/ui/Pagination";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: "Stay up to date with the latest news, announcements, and updates from City of Riverside City Hall.",
};

const PER_PAGE = 6;

const FALLBACK_POSTS: Post[] = [
  { id: "1", databaseId: 1, title: "City Council Approves 2025 Infrastructure Plan",       slug: "city-council-approves-2025-infrastructure-plan",  date: "2025-01-15", excerpt: "<p>The Riverside City Council unanimously approved a $42 million infrastructure improvement plan.</p>" },
  { id: "2", databaseId: 2, title: "New Community Center Opens in East Riverside",          slug: "new-community-center-opens-east-riverside",         date: "2025-02-01", excerpt: "<p>The long-awaited East Riverside Community Center opened its doors to the public this week.</p>" },
  { id: "3", databaseId: 3, title: "Online Permit Portal Launches — Apply from Home",       slug: "online-permit-portal-launches",                     date: "2025-03-10", excerpt: "<p>Riverside residents can now apply for building and zoning permits entirely online.</p>" },
  { id: "4", databaseId: 4, title: "Free Electronics Recycling Event — August 10",          slug: "free-electronics-recycling-august-10",              date: "2025-07-01", excerpt: "<p>The Public Works Department is hosting a free electronics recycling drop-off event on Saturday, August 10.</p>" },
  { id: "5", databaseId: 5, title: "Water Conservation Program Offers Rebates Through September", slug: "water-conservation-rebates",                  date: "2025-06-15", excerpt: "<p>Residential customers who install qualifying water-efficient fixtures may receive rebates of up to $200.</p>" },
  { id: "6", databaseId: 6, title: "Downtown Farmers Market Returns Every Thursday",        slug: "downtown-farmers-market-thursdays",                  date: "2025-05-01", excerpt: "<p>The Downtown Riverside Farmers Market returns for its 14th season every Thursday from 9 am to 1 pm.</p>" },
];

function stripHtml(html = "") { return html.replace(/<[^>]+>/g, ""); }

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

interface WPPosts { posts?: { nodes: Post[] } }

interface PageProps { searchParams: { page?: string } }

export default async function NewsPage({ searchParams }: PageProps) {
  const currentPage = Math.max(1, Number(searchParams.page ?? 1));
  let posts: Post[] = FALLBACK_POSTS;
  let totalPages = 1;

  try {
    const data = await queryWP<WPPosts>(GET_POSTS_PAGINATED, { first: 100 });
    if (data?.posts?.nodes?.length) {
      const all = data.posts.nodes;
      totalPages = Math.ceil(all.length / PER_PAGE);
      posts = all.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
    }
  } catch { /* WordPress offline */ }

  return (
    <>
      <section className="bg-white border-b border-slate-200" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-500 mb-4" role="list">
              <li><Link href="/" className="hover:text-civic-600 transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><span className="font-medium text-slate-900" aria-current="page">News</span></li>
            </ol>
          </nav>
          <h1 className="text-4xl font-black text-slate-900 mb-3">News & Announcements</h1>
          <p className="text-xl text-slate-500">Stay informed with the latest from City Hall.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="News articles">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {posts.map((post) => (
            <li key={post.id}>
              <article>
                <Card interactive as="div" className="h-full">
                  <Link href={`/news/${post.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-600 rounded-xl h-full" aria-labelledby={`post-title-${post.databaseId}`}>
                    <div className="h-1.5 bg-gradient-to-r from-civic-600 to-amber-500 rounded-t-xl" aria-hidden="true" />
                    <div className="p-6">
                      {post.categories?.nodes?.[0] && <Badge variant="primary" size="sm" className="mb-3">{post.categories.nodes[0].name}</Badge>}
                      <time dateTime={post.date} className="text-xs text-slate-400 font-medium block mb-2">{formatDate(post.date)}</time>
                      <h2 id={`post-title-${post.databaseId}`} className="font-bold text-lg text-slate-900 leading-snug mb-3 line-clamp-2">{post.title}</h2>
                      {post.excerpt && <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">{stripHtml(post.excerpt)}</p>}
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-civic-600">
                        Read article <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                      </span>
                    </div>
                  </Link>
                </Card>
              </article>
            </li>
          ))}
        </ul>
        <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/news" />
      </section>
    </>
  );
}
