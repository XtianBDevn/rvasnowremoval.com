import Link from "next/link";
import { Metadata } from "next";
import { FaArrowRight, FaStar } from "react-icons/fa";
import { servicesData } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Our Services | Albus Landscape Artisans",
  description:
    "Comprehensive landscaping services including design, maintenance, hardscaping, irrigation, tree care, and seasonal cleanup. Professional results guaranteed.",
  keywords: [
    "landscaping services",
    "lawn maintenance",
    "landscape design",
    "hardscaping",
    "irrigation",
    "Richmond VA",
  ],
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 py-20">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-emerald-700/50 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
              <FaStar className="mr-2" />
              <span className="text-sm font-semibold">
                Full-Service Landscaping Solutions
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>

            <p className="text-xl md:text-2xl text-emerald-50 leading-relaxed">
              From design to maintenance, we provide comprehensive landscaping
              services to transform and maintain your outdoor spaces with
              artisan-level craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => {
              const ServiceIcon = service.icon;
              const isPopular = service.slug === "landscape-design" || service.slug === "lawn-maintenance";

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="relative bg-gradient-to-br from-emerald-600 to-emerald-700 p-8">
                    {isPopular && (
                      <div className="absolute top-4 right-4 bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
                        Most Popular
                      </div>
                    )}

                    <div className="bg-white/20 backdrop-blur-sm w-20 h-20 rounded-xl flex items-center justify-center mb-4">
                      <ServiceIcon className="text-5xl text-white" />
                    </div>

                    <h3 className="text-3xl font-bold text-white mb-2">
                      {service.title}
                    </h3>

                    <p className="text-emerald-100 text-sm">
                      Starting at{" "}
                      <span className="text-2xl font-bold text-white">
                        {service.pricing.starting}
                      </span>
                    </p>
                  </div>

                  {/* Card Body */}
                  <div className="p-8">
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {service.shortDescription}
                    </p>

                    {/* Key Features */}
                    <div className="space-y-2 mb-6">
                      {service.features.slice(0, 4).map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-sm"
                        >
                          <div className="bg-emerald-100 rounded-full p-1 mt-0.5">
                            <svg
                              className="w-3 h-3 text-emerald-600"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                      {service.features.length > 4 && (
                        <p className="text-sm text-gray-500 italic ml-6">
                          + {service.features.length - 4} more features
                        </p>
                      )}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-emerald-600 font-semibold group-hover:translate-x-2 transition-transform flex items-center">
                        View Details
                        <FaArrowRight className="ml-2" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
              Why Choose Albus Landscape Artisans?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-emerald-50 p-8 rounded-xl">
                <div className="bg-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl text-white font-bold">15+</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Years of Excellence
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Over a decade of transforming outdoor spaces with expert
                  craftsmanship and attention to detail.
                </p>
              </div>

              <div className="bg-emerald-50 p-8 rounded-xl">
                <div className="bg-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl text-white font-bold">500+</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Projects Completed
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Hundreds of satisfied clients across Richmond and surrounding
                  areas trust us with their landscapes.
                </p>
              </div>

              <div className="bg-emerald-50 p-8 rounded-xl">
                <div className="bg-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl text-white font-bold">100%</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Satisfaction Guaranteed
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We don't rest until you're thrilled with the results. Your
                  happiness is our success metric.
                </p>
              </div>

              <div className="bg-emerald-50 p-8 rounded-xl">
                <div className="bg-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl text-white font-bold">A+</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  BBB Accredited
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Top-rated and fully licensed, bonded, and insured for your
                  peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Outdoor Space?
          </h2>
          <p className="text-emerald-100 text-xl mb-8 max-w-2xl mx-auto">
            Get a free, no-obligation quote for any of our professional
            landscaping services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-block bg-white text-emerald-800 px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Get Free Quote
            </Link>
            <Link
              href="/contact"
              className="inline-block bg-emerald-700 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-600 transition-all border-2 border-emerald-600"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
