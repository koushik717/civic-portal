import type { Metadata } from "next";
import Link from "next/link";
import { queryWP }         from "@/lib/apollo-client";
import { GET_ALL_SERVICES }  from "@/lib/graphql/queries";
import type { CityService, ServiceCategory } from "@/types/wordpress";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "City Services",
  description: "Search and browse all City of Riverside services — pay bills, apply for permits, report issues, and more.",
};

const FALLBACK_SERVICES: CityService[] = [
  { id: "1", databaseId: 1, title: "Pothole Reporting",          slug: "pothole-reporting",   excerpt: "<p>Report potholes and road damage online.</p>",            serviceCategories: { nodes: [{ name: "Public Works",      slug: "public-works" }] } },
  { id: "2", databaseId: 2, title: "Building Permit Application", slug: "building-permit",     excerpt: "<p>Apply for residential or commercial building permits.</p>",serviceCategories: { nodes: [{ name: "Planning & Zoning", slug: "planning-zoning" }] } },
  { id: "3", databaseId: 3, title: "Water Bill Payment",          slug: "water-bill",          excerpt: "<p>Pay your water and sewer bill online.</p>",               serviceCategories: { nodes: [{ name: "Finance & Budget",  slug: "finance-budget" }] } },
  { id: "4", databaseId: 4, title: "Park Facility Reservation",   slug: "park-reservation",    excerpt: "<p>Reserve a park pavilion or sports field.</p>",             serviceCategories: { nodes: [{ name: "Parks & Recreation",slug: "parks-recreation" }] } },
  { id: "5", databaseId: 5, title: "Business License Renewal",    slug: "business-license",    excerpt: "<p>Renew your city business license annually.</p>",           serviceCategories: { nodes: [{ name: "Finance & Budget",  slug: "finance-budget" }] } },
  { id: "6", databaseId: 6, title: "Police Non-Emergency Line",   slug: "police-non-emergency",excerpt: "<p>For non-emergency incidents, call or submit a report online.</p>",serviceCategories: { nodes: [{ name: "Police Department", slug: "police-department" }] } },
  { id: "7", databaseId: 7, title: "Noise Complaint",             slug: "noise-complaint",     excerpt: "<p>Submit a noise complaint for residential or commercial disturbances.</p>",serviceCategories: { nodes: [{ name: "Police Department", slug: "police-department" }] } },
  { id: "8", databaseId: 8, title: "Tree Trimming Request",       slug: "tree-trimming",       excerpt: "<p>Request city-owned tree trimming for trees near sidewalks.</p>",serviceCategories: { nodes: [{ name: "Public Works",      slug: "public-works" }] } },
];

const FALLBACK_CATEGORIES: ServiceCategory[] = [
  { name: "Public Works",       slug: "public-works",      count: 2 },
  { name: "Planning & Zoning",  slug: "planning-zoning",   count: 1 },
  { name: "Finance & Budget",   slug: "finance-budget",    count: 2 },
  { name: "Parks & Recreation", slug: "parks-recreation",  count: 1 },
  { name: "Police Department",  slug: "police-department", count: 2 },
];

interface WPServices {
  cityServices?:     { nodes: CityService[]     };
  serviceCategories?: { nodes: ServiceCategory[] };
}

export default async function ServicesPage() {
  let services:   CityService[]    = FALLBACK_SERVICES;
  let categories: ServiceCategory[] = FALLBACK_CATEGORIES;

  try {
    const data = await queryWP<WPServices>(GET_ALL_SERVICES);
    if (data?.cityServices?.nodes?.length)      services   = data.cityServices.nodes;
    if (data?.serviceCategories?.nodes?.length) categories = data.serviceCategories.nodes;
  } catch { /* WordPress offline */ }

  return (
    <>
      <section className="bg-white border-b border-slate-200" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-500 mb-4" role="list">
              <li><Link href="/" className="hover:text-civic-600 transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><span className="font-medium text-slate-900" aria-current="page">Services</span></li>
            </ol>
          </nav>
          <h1 className="text-4xl font-black text-slate-900 mb-3">City Services</h1>
          <p className="text-xl text-slate-500 max-w-2xl">
            Search and filter all city services. Can&rsquo;t find what you need?{" "}
            <Link href="/contact" className="text-civic-600 underline hover:text-civic-700">Contact us</Link>.
          </p>
        </div>
      </section>
      <ServicesClient services={services} categories={categories} />
    </>
  );
}
