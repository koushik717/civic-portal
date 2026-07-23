import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { queryWP }              from "@/lib/apollo-client";
import { GET_DEPARTMENT_BY_SLUG, GET_ALL_DEPARTMENT_SLUGS } from "@/lib/graphql/queries";
import type { Department }      from "@/types/wordpress";
import Button from "@/components/ui/Button";

interface Props { params: { slug: string } }

interface SlugList { departments?: { nodes: { slug: string }[] } }
interface DeptData  { department?: Department }

export async function generateStaticParams() {
  try {
    const data = await queryWP<SlugList>(GET_ALL_DEPARTMENT_SLUGS);
    return (data?.departments?.nodes ?? []).map((d) => ({ slug: d.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const data = await queryWP<DeptData>(GET_DEPARTMENT_BY_SLUG, { slug: params.slug });
    const dept = data?.department;
    if (!dept) return { title: "Department Not Found" };
    return {
      title:       dept.title,
      description: `Contact information, hours, and details for the ${dept.title}.`,
    };
  } catch { return { title: "Department" }; }
}

function BreadcrumbSchema({ dept }: { dept: Department }) {
  const schema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",        item: "https://civic-portal.vercel.app/" },
      { "@type": "ListItem", position: 2, name: "Departments", item: "https://civic-portal.vercel.app/departments" },
      { "@type": "ListItem", position: 3, name: dept.title,    item: `https://civic-portal.vercel.app/departments/${dept.slug}` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default async function DepartmentDetailPage({ params }: Props) {
  let dept: Department | null = null;
  try {
    const data = await queryWP<DeptData>(GET_DEPARTMENT_BY_SLUG, { slug: params.slug });
    dept = data?.department ?? null;
  } catch { /* offline */ }

  if (!dept) notFound();

  const infoItems = [
    { icon: "👤", label: "Department Head",  value: dept.departmentHead,  type: "text"  },
    { icon: "📞", label: "Phone",             value: dept.departmentPhone, type: "phone" },
    { icon: "✉️", label: "Email",             value: dept.departmentEmail, type: "email" },
    { icon: "🕐", label: "Office Hours",      value: dept.departmentHours, type: "text"  },
    { icon: "📍", label: "Address",           value: dept.departmentAddress ?? "3900 Main Street, Riverside, CA 92522", type: "text" },
  ].filter((item) => item.value);

  return (
    <>
      <BreadcrumbSchema dept={dept} />

      <section className="bg-white border-b border-slate-200" aria-label="Department header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-500 mb-4" role="list">
              <li><Link href="/" className="hover:text-civic-600 transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><Link href="/departments" className="hover:text-civic-600 transition-colors">Departments</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><span className="font-medium text-slate-900" aria-current="page">{dept.title}</span></li>
            </ol>
          </nav>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-civic-600 flex items-center justify-center text-white font-black text-3xl flex-shrink-0" aria-hidden="true">
              {dept.title.charAt(0)}
            </div>
            <div>
              <h1 className="text-4xl font-black text-slate-900">{dept.title}</h1>
              {dept.departmentHead && <p className="text-slate-500 mt-1">Headed by {dept.departmentHead}</p>}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <article className="lg:col-span-2">
            {dept.content ? (
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: dept.content }} />
            ) : dept.excerpt ? (
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: dept.excerpt }} />
            ) : (
              <p className="text-slate-600">For more information, please contact us directly.</p>
            )}
          </article>

          <aside aria-label="Department contact information">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sticky top-24">
              <h2 className="font-bold text-slate-900 text-lg mb-5">Contact Information</h2>
              <dl className="space-y-4">
                {infoItems.map(({ icon, label, value, type }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="text-xl mt-0.5 flex-shrink-0" aria-hidden="true">{icon}</span>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</dt>
                      <dd className="text-slate-800 text-sm mt-0.5 break-words">
                        {type === "phone" ? (
                          <a href={`tel:${value?.replace(/\D/g, "")}`} className="text-civic-600 hover:underline">{value}</a>
                        ) : type === "email" ? (
                          <a href={`mailto:${value}`} className="text-civic-600 hover:underline">{value}</a>
                        ) : value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2">
                <Button href="/contact" variant="primary" className="w-full justify-center">Send Message</Button>
                <Button href="/departments" variant="ghost" className="w-full justify-center !text-slate-600">← All Departments</Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
