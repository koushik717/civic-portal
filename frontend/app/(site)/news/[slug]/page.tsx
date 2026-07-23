import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { queryWP }       from "@/lib/apollo-client";
import { GET_POST_BY_SLUG, GET_ALL_POST_SLUGS } from "@/lib/graphql/queries";
import type { Post }     from "@/types/wordpress";
import Button from "@/components/ui/Button";
import Badge  from "@/components/ui/Badge";

interface Props { params: { slug: string } }
interface SlugList { posts?: { nodes: { slug: string }[] } }
interface PostData  { post?: Post }

export async function generateStaticParams() {
  try {
    const data = await queryWP<SlugList>(GET_ALL_POST_SLUGS);
    return (data?.posts?.nodes ?? []).map((p) => ({ slug: p.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const data = await queryWP<PostData>(GET_POST_BY_SLUG, { slug: params.slug });
    const post = data?.post;
    if (!post) return { title: "Article Not Found" };
    return {
      title:       post.title,
      description: post.excerpt?.replace(/<[^>]+>/g, "").slice(0, 155),
    };
  } catch { return { title: "Article" }; }
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function NewsDetailPage({ params }: Props) {
  let post: Post | null = null;
  try {
    const data = await queryWP<PostData>(GET_POST_BY_SLUG, { slug: params.slug });
    post = data?.post ?? null;
  } catch { /* offline */ }

  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org", "@type": "NewsArticle",
    headline: post.title, datePublished: post.date,
    author:    { "@type": "Organization", name: "City of Riverside" },
    publisher: { "@type": "Organization", name: "City of Riverside", url: "https://civic-portal.vercel.app" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-white border-b border-slate-200" aria-label="Article header">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-500 mb-4" role="list">
              <li><Link href="/" className="hover:text-civic-600 transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><Link href="/news" className="hover:text-civic-600 transition-colors">News</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><span className="font-medium text-slate-900 line-clamp-1" aria-current="page">{post.title}</span></li>
            </ol>
          </nav>
          {post.categories?.nodes?.[0] && (
            <Badge variant="primary" className="mb-4">{post.categories.nodes[0].name}</Badge>
          )}
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.author?.node?.name && <><span aria-hidden="true">·</span><span>By {post.author.node.name}</span></>}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article aria-label={post.title}>
          {post.content ? (
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : post.excerpt ? (
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
          ) : null}
        </article>
        <div className="mt-10 pt-8 border-t border-slate-200 flex items-center justify-between">
          <Button href="/news" variant="ghost">← Back to News</Button>
          <Button href="/contact" variant="secondary">Share Feedback</Button>
        </div>
      </div>
    </>
  );
}
