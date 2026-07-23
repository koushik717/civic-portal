import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact City Hall",
  description:
    "Contact the City of Riverside. Find department phone numbers, hours, address, and send a message to city staff.",
  openGraph: {
    title:       "Contact City Hall | City of Riverside",
    description: "Get in touch with Riverside city departments and staff.",
  },
};

const departments = [
  { name: "Main City Hall",     phone: "(555) 300-1000", hours: "Mon–Fri 8 am – 5 pm" },
  { name: "Public Works",       phone: "(555) 300-1000", hours: "Mon–Fri 8 am – 5 pm" },
  { name: "Parks & Recreation", phone: "(555) 300-1100", hours: "Mon–Fri 8 am – 6 pm" },
  { name: "Planning & Zoning",  phone: "(555) 300-1200", hours: "Mon–Fri 8 am – 4:30 pm" },
  { name: "Police (non-emrg)", phone: "(555) 911-1000", hours: "24/7" },
  { name: "Finance",            phone: "(555) 300-1300", hours: "Mon–Fri 9 am – 4 pm" },
];

const CITY_HALL_LAT  = 33.9806;
const CITY_HALL_LON  = -117.3755;
const MAP_URL =
  `https://www.openstreetmap.org/export/embed.html?bbox=${CITY_HALL_LON - 0.005},${CITY_HALL_LAT - 0.003},${CITY_HALL_LON + 0.005},${CITY_HALL_LAT + 0.003}&layer=mapnik&marker=${CITY_HALL_LAT},${CITY_HALL_LON}`;

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type":    "GovernmentOffice",
    name:       "City of Riverside — City Hall",
    url:        "https://civic-portal.vercel.app/contact",
    telephone:  "+1-555-300-1000",
    address: {
      "@type":         "PostalAddress",
      streetAddress:   "3900 Main Street",
      addressLocality: "Riverside",
      addressRegion:   "CA",
      postalCode:      "92522",
      addressCountry:  "US",
    },
    openingHours: "Mo-Fr 08:00-17:00",
    geo: {
      "@type":    "GeoCoordinates",
      latitude:   CITY_HALL_LAT,
      longitude:  CITY_HALL_LON,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── Page header ── */}
      <section className="bg-white border-b border-slate-200" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-500 mb-4" role="list">
              <li><Link href="/" className="hover:text-civic-600 transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li><span className="font-medium text-slate-900" aria-current="page">Contact</span></li>
            </ol>
          </nav>
          <h1 className="text-4xl font-black text-slate-900 mb-3">Contact City Hall</h1>
          <p className="text-xl text-slate-500 max-w-2xl">
            Reach any city department or send us a message and we&rsquo;ll respond within 2 business days.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* ── Left: form + quick contacts ── */}
          <div className="lg:col-span-3 space-y-8">

            {/* Contact form */}
            <section aria-labelledby="form-heading">
              <h2 id="form-heading" className="text-2xl font-bold text-slate-900 mb-5">
                Send a Message
              </h2>
              <ContactForm />
            </section>

            {/* Quick contacts */}
            <section aria-labelledby="quick-contacts-heading">
              <h2 id="quick-contacts-heading" className="text-2xl font-bold text-slate-900 mb-5">
                Quick Contacts
              </h2>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-card">
                <table className="w-full text-sm" aria-label="Department phone numbers and hours">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold text-slate-600">Department</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold text-slate-600">Phone</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold text-slate-600 hidden sm:table-cell">Hours</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {departments.map((dept) => (
                      <tr key={dept.name} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 font-medium text-slate-900">{dept.name}</td>
                        <td className="px-5 py-3">
                          <a
                            href={`tel:${dept.phone.replace(/\D/g, "")}`}
                            className="text-civic-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded"
                            aria-label={`Call ${dept.name} at ${dept.phone}`}
                          >
                            {dept.phone}
                          </a>
                        </td>
                        <td className="px-5 py-3 text-slate-500 hidden sm:table-cell">{dept.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* ── Right: address + map ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Address card */}
            <section
              aria-labelledby="address-heading"
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-card"
            >
              <h2 id="address-heading" className="font-bold text-lg text-slate-900 mb-4">City Hall</h2>
              <address className="not-italic text-slate-600 text-sm space-y-2 leading-relaxed">
                <p className="font-semibold text-slate-900">City of Riverside — City Hall</p>
                <p>3900 Main Street</p>
                <p>Riverside, CA 92522</p>
                <p className="pt-2">
                  <strong>General:</strong>{" "}
                  <a href="tel:+15553001000" className="text-civic-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded">
                    (555) 300-1000
                  </a>
                </p>
                <p>
                  <strong>TDD/TTY:</strong>{" "}
                  <a href="tel:+15553009999" className="text-civic-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded">
                    (555) 300-9999
                  </a>
                </p>
                <p className="pt-2">
                  <strong>Hours:</strong> Monday – Friday, 8 am – 5 pm<br />
                  Closed on city holidays.
                </p>
              </address>
            </section>

            {/* Map embed */}
            <section aria-labelledby="map-heading">
              <h2 id="map-heading" className="font-bold text-lg text-slate-900 mb-3">Location</h2>
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-card">
                <iframe
                  src={MAP_URL}
                  title="City Hall location on OpenStreetMap"
                  width="100%"
                  height="300"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Interactive map showing Riverside City Hall at 3900 Main Street"
                  className="block"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2 text-center">
                Map data ©{" "}
                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-600 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 rounded"
                >
                  OpenStreetMap contributors
                </a>
              </p>
            </section>

            {/* Emergency notice */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5" role="note" aria-label="Emergency information">
              <p className="text-sm font-bold text-red-900 mb-1">🚨 For Emergencies</p>
              <p className="text-sm text-red-700">
                Call <a href="tel:911" className="font-bold underline">911</a> immediately. Do not use this form for emergencies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
