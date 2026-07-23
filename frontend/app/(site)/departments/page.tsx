import type { Metadata } from "next";
import Link   from "next/link";
import { queryWP }             from "@/lib/apollo-client";
import { GET_ALL_DEPARTMENTS } from "@/lib/graphql/queries";
import type { Department }     from "@/types/wordpress";
import Card   from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Browse all City of Riverside departments. Find contact information, office hours, and department leadership.",
};

const FALLBACK_DEPARTMENTS: Department[] = [
  { id: "1", databaseId: 1, title: "Public Works",       slug: "public-works",     departmentHead: "Maria Gonzalez",     departmentPhone: "(555) 300-1000", departmentEmail: "publicworks@riverside.gov", departmentHours: "Mon–Fri 8 am – 5 pm",    excerpt: "<p>Maintains the city's infrastructure including roads, bridges, and water systems.</p>" },
  { id: "2", databaseId: 2, title: "Parks & Recreation", slug: "parks-recreation", departmentHead: "James Okafor",        departmentPhone: "(555) 300-1100", departmentEmail: "parks@riverside.gov",       departmentHours: "Mon–Fri 8 am – 6 pm",    excerpt: "<p>Manages over 40 parks, sports facilities, and community programs.</p>" },
  { id: "3", databaseId: 3, title: "Planning & Zoning",  slug: "planning-zoning",  departmentHead: "Sandra Lee",          departmentPhone: "(555) 300-1200", departmentEmail: "planning@riverside.gov",    departmentHours: "Mon–Fri 8 am – 4:30 pm", excerpt: "<p>Oversees land use, building permits, and long-range city planning.</p>" },
  { id: "4", databaseId: 4, title: "Police Department",  slug: "police",            departmentHead: "Chief Robert Dawson", departmentPhone: "(555) 911-0000", departmentEmail: "police@riverside.gov",      departmentHours: "24 / 7",                 excerpt: "<p>Committed to serving and protecting the community with integrity.</p>" },
  { id: "5", databaseId: 5, title: "Finance & Budget",   slug: "finance-budget",   departmentHead: "Dr. Angela Pierce",   departmentPhone: "(555) 300-1300", departmentEmail: "finance@riverside.gov",     departmentHours: "Mon–Fri 9 am – 4 pm",    excerpt: "<p>Manages the city budget, payroll, accounts payable, and financial reporting.</p>" },
  { id: "6", databaseId: 6, title: "City Clerk",         slug: "city-clerk",       departmentHead: "Michael Torres",      departmentPhone: "(555) 300-1400", departmentEmail: "cityclerk@riverside.gov",   departmentHours: "Mon–Fri 8 am – 5 pm",    excerpt: "<p>Maintains official city records and supports the City Council.</p>" },
];

function stripHtml(html = "") { return html.replace(/<[^>]+>/g, ""); }

interface WPDepts { departments?: { nodes: Department[] } }

export default async function DepartmentsPage() {
  let departments: Department[] = FALLBACK_DEPARTMENTS;
  try {
    const data = await queryWP<WPDepts>(GET_ALL_DEPARTMENTS);
    if (data?.departments?.nodes?.length) departments = data.departments.nodes;
  } catch { /* WordPress offline */ }

  return (
    <>
      <section className="bg-white border-b border-slate-200" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-500 mb-4" role="list">
              <li><Link href="/" className="hover:text-civic-600 transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><span className="font-medium text-slate-900" aria-current="page">Departments</span></li>
            </ol>
          </nav>
          <h1 className="text-4xl font-black text-slate-900 mb-3">Department Directory</h1>
          <p className="text-xl text-slate-500 max-w-2xl">Find contact information and office hours for every city department.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="City departments" role="list">
          {departments.map((dept) => (
            <li key={dept.id}>
              <article>
                <Card interactive as="div" className="h-full">
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="block p-6 h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-600 rounded-xl"
                    aria-label={`${dept.title} department details`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-civic-600 flex items-center justify-center text-white font-black text-xl flex-shrink-0 group-hover:bg-civic-700 transition-colors" aria-hidden="true">
                        {dept.title.charAt(0)}
                      </div>
                      <svg className="w-5 h-5 text-slate-300 group-hover:text-civic-600 transition-colors mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <h2 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-civic-600 transition-colors leading-snug">{dept.title}</h2>
                    {dept.excerpt && (
                      <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">{stripHtml(dept.excerpt)}</p>
                    )}
                    <dl className="space-y-1.5 text-sm">
                      {dept.departmentHead  && <div className="flex items-center gap-2 text-slate-600"><dt className="sr-only">Head</dt><span aria-hidden="true">👤</span><dd>{dept.departmentHead}</dd></div>}
                      {dept.departmentPhone && <div className="flex items-center gap-2 text-slate-600"><dt className="sr-only">Phone</dt><span aria-hidden="true">📞</span><dd>{dept.departmentPhone}</dd></div>}
                      {dept.departmentHours && <div className="flex items-center gap-2 text-slate-600"><dt className="sr-only">Hours</dt><span aria-hidden="true">🕐</span><dd>{dept.departmentHours}</dd></div>}
                    </dl>
                  </Link>
                </Card>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
