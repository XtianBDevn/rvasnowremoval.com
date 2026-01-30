import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  FaCheck,
  FaQuoteLeft,
  FaArrowRight,
  FaPhone,
  FaStar,
} from "react-icons/fa";
import {
  getServiceBySlug,
  getRelatedServices,
  servicesData,
} from "@/lib/data/services";

interface ServicePageProps {
  params: {
    slug: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | Albus Landscape Artisans`,
    description: service.shortDescription,
    keywords: [
      service.title.toLowerCase(),
      "landscaping",
      "Richmond VA",
      "professional",
      "outdoor services",
    ],
  };
}

// Generate static paths for all services
export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(params.slug);
  const ServiceIcon = service.icon;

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
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-emerald-200 mb-8 text-sm">
              <Link
                href="/"
                className="hover:text-white transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-white">{service.title}</span>
            </nav>

            {/* Icon & Title */}
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-emerald-600 p-4 rounded-xl">
                <ServiceIcon className="text-4xl text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                  {service.title}
                </h1>
                <p className="text-emerald-200 mt-2">
                  Professional {service.title.toLowerCase()} services
                </p>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-xl text-emerald-50 mb-8 leading-relaxed">
              {service.longDescription}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-emerald-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105 group"
              >
                Get Free Quote
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+18042183105"
                className="inline-flex items-center justify-center bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-600 transition-all border-2 border-emerald-600"
              >
                <FaPhone className="mr-2" />
                Call 804.218-3105
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            What's Included
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Comprehensive {service.title.toLowerCase()} services designed for
            excellence
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <FaCheck className="text-2xl text-emerald-600 mb-3" />
                <h3 className="font-semibold text-gray-900">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
              Why Choose Our {service.title}?
            </h2>

            <div className="space-y-4">
              {service.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md"
                >
                  <div className="bg-emerald-100 p-3 rounded-lg flex-shrink-0">
                    <FaStar className="text-emerald-600 text-xl" />
                  </div>
                  <p className="text-lg text-gray-700 pt-2">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Our Process
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Simple, transparent, and designed for your success
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {service.process.map((step, index) => (
                <div key={index} className="flex gap-6">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                      {step.step}
                    </div>
                    {index < service.process.length - 1 && (
                      <div className="w-0.5 h-full bg-emerald-200 mx-auto mt-4" />
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="pb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border-4 border-emerald-100">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Investment
              </h2>
              <div className="text-5xl font-bold text-emerald-600 mb-4">
                {service.pricing.starting}
                <span className="text-2xl text-gray-600 font-normal">+</span>
              </div>
              <p className="text-gray-600">{service.pricing.note}</p>
            </div>

            <div className="space-y-4 pt-6 border-t">
              <Link
                href="/quote"
                className="block w-full bg-emerald-600 text-white text-center px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg"
              >
                Request Your Free Quote
              </Link>
              <p className="text-center text-sm text-gray-500">
                No obligation • Free consultation • 24-hour response
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {service.faq.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start gap-3">
                  <FaQuoteLeft className="text-emerald-600 flex-shrink-0 mt-1" />
                  {item.question}
                </h3>
                <p className="text-gray-700 leading-relaxed pl-9">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Have more questions?</p>
            <Link
              href="/contact"
              className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Other Services You Might Like
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {relatedServices.map((relatedService) => {
              const RelatedIcon = relatedService.icon;
              return (
                <Link
                  key={relatedService.slug}
                  href={`/services/${relatedService.slug}`}
                  className="group bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="bg-emerald-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                    <RelatedIcon className="text-3xl text-emerald-600 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {relatedService.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-4">
                    {relatedService.shortDescription}
                  </p>

                  <div className="flex items-center text-emerald-600 font-semibold group-hover:translate-x-2 transition-transform">
                    Learn More
                    <FaArrowRight className="ml-2" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-emerald-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-emerald-100 text-xl mb-8 max-w-2xl mx-auto">
            Let's bring your vision to life with our expert {service.title.toLowerCase()} services
          </p>
          <Link
            href="/quote"
            className="inline-block bg-white text-emerald-800 px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
          >
            Get Your Free Quote Today
          </Link>
        </div>
      </section>
    </div>
  );
}
