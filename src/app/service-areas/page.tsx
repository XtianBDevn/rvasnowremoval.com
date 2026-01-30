import { Metadata } from "next";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Service Areas | RVA Snow Removal",
  description:
    "RVA Snow Removal serves Richmond, Henrico, Chesterfield, Hanover, and surrounding Central Virginia communities.",
};

const serviceAreas = [
  {
    name: "City of Richmond",
    description:
      "Downtown, Fan District, Museum District, Church Hill, Northside, Southside, and surrounding neighborhoods.",
  },
  {
    name: "Henrico County",
    description:
      "Short Pump, West End, Lakeside, East End, Sandston, and nearby commercial and residential areas.",
  },
  {
    name: "Chesterfield County",
    description:
      "Midlothian, Bon Air, Chester, Brandermill, Woodlake, and surrounding communities.",
  },
  {
    name: "Hanover County",
    description:
      "Mechanicsville, Ashland, Atlee, and nearby neighborhoods.",
  },
  {
    name: "Business Corridors",
    description:
      "Commercial properties along I-64, I-95, Powhite Parkway, and major retail corridors across Greater Richmond.",
  },
  {
    name: "On-Request Areas",
    description:
      "Select properties slightly outside our core radius may be served on a case-by-case basis. Call to confirm.",
  },
];

export default function ServiceAreasPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900 py-20">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center text-sky-200 mb-4 text-sm font-semibold uppercase tracking-wide">
              <FaMapMarkerAlt className="mr-2" />
              Service Areas
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Where We Plow &amp; De‑Ice in Greater Richmond
            </h1>
            <p className="text-lg md:text-xl text-slate-100 leading-relaxed">
              RVA Snow Removal provides 24/7 snow plowing, de-icing, and sidewalk
              clearing across Richmond, Henrico, Chesterfield, Hanover, and
              nearby Central Virginia communities.
            </p>
          </div>
        </div>
      </section>

      {/* Areas grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceAreas.map((area) => (
              <div
                key={area.name}
                className="border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-sky-500" />
                  {area.name}
                </h2>
                <p className="text-slate-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-slate-600 max-w-2xl mx-auto">
            Not sure if you&apos;re in our service area? Reach out and we&apos;ll let you
            know within minutes if we can add you to our route.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need Snow Removal in Your Area?
          </h2>
          <p className="text-slate-200 text-lg mb-8 max-w-2xl mx-auto">
            Call or email John Albus for fast, reliable snow and ice service
            across Greater Richmond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <a
              href="tel:+18042183105"
              className="inline-flex items-center justify-center bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl"
            >
              <FaPhone className="mr-2" />
              804.218-3105
            </a>
            <a
              href="mailto:albusjohn23@gmail.com"
              className="inline-flex items-center justify-center bg-sky-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-sky-700 transition-all"
            >
              <FaEnvelope className="mr-2" />
              albusjohn23@gmail.com
            </a>
          </div>
          <p className="text-slate-400 text-sm">
            Prefer forms? You can also {" "}
            <Link
              href="/quote"
              className="text-sky-300 font-semibold hover:underline"
            >
              request a free quote online
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
