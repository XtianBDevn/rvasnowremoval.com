import Link from "next/link";
import { servicesData } from "@/lib/data/services";
import { FaSnowflake } from "react-icons/fa";

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-sky-600 font-semibold mb-4">
            <FaSnowflake />
            <span>WINTER SERVICES</span>
            <FaSnowflake />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Complete Snow & Ice Solutions
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From emergency response to seasonal contracts, we keep Richmond
            properties safe and accessible all winter long.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
              >
                {/* Icon */}
                <div className="bg-sky-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors">
                  <Icon className="text-3xl text-sky-600 group-hover:text-white transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed mb-4">
                  {service.shortDescription}
                </p>

                {/* Pricing teaser */}
                <div className="text-sm text-slate-500 mb-4">
                  Starting at <span className="font-semibold text-slate-700">{service.pricing.starting}</span>
                </div>

                {/* Learn more link */}
                <div className="flex items-center text-sky-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Learn More
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Emergency CTA */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Need Emergency Snow Removal?
          </h3>
          <p className="text-xl text-red-100 mb-6 max-w-2xl mx-auto">
            Our crews are standing by 24/7. Call now for immediate dispatch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+18045551234"
              className="inline-flex items-center justify-center bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-50 transition-all"
            >
              Call (804) 555-1234
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center bg-red-800 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-900 transition-all border-2 border-red-500"
            >
              Get Emergency Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
