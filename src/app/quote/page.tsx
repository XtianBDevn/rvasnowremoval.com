import { Metadata } from "next";
import Link from "next/link";
import { FaCheckCircle, FaClock, FaFileAlt, FaHandshake } from "react-icons/fa";
import QuoteRequestForm from "@/components/forms/QuoteRequestForm";

export const metadata: Metadata = {
  title: "Get Free Quote | Albus Landscape Artisans",
  description:
    "Request a free, no-obligation quote for your landscaping project. Fast response, detailed estimates, and expert consultation. 24-hour turnaround guaranteed.",
  keywords: [
    "landscaping quote",
    "free estimate",
    "landscape design cost",
    "Richmond VA landscaper",
    "hardscaping quote",
  ],
};

export default function QuotePage() {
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
              <FaCheckCircle className="mr-2" />
              <span className="text-sm font-semibold">
                Free • No Obligation • 24-Hour Response
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Get Your Free Quote
            </h1>

            <p className="text-xl md:text-2xl text-emerald-50 leading-relaxed mb-8">
              Tell us about your project and we'll prepare a detailed,
              customized quote tailored to your needs and budget.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-emerald-100">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" />
                <span>No Pressure</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" />
                <span>Transparent Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" />
                <span>Expert Advice</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What to Expect
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFileAlt className="text-3xl text-emerald-600" />
              </div>
              <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Submit Details
              </h3>
              <p className="text-gray-600">
                Fill out our simple form with your project information and
                preferences.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-3xl text-emerald-600" />
              </div>
              <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Quick Review
              </h3>
              <p className="text-gray-600">
                Our team reviews your request and may reach out for
                clarifications.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFileAlt className="text-3xl text-emerald-600" />
              </div>
              <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Receive Quote
              </h3>
              <p className="text-gray-600">
                Get a detailed quote with pricing breakdown within 24 hours.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHandshake className="text-3xl text-emerald-600" />
              </div>
              <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Move Forward
              </h3>
              <p className="text-gray-600">
                Schedule your consultation and let's bring your vision to life!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <QuoteRequestForm />
        </div>
      </section>

      {/* Recent Work Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              See What We Can Do for You
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Browse our portfolio to see examples of completed projects
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Placeholder project cards */}
              <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
                <p className="text-gray-500">Project 1</p>
              </div>
              <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
                <p className="text-gray-500">Project 2</p>
              </div>
              <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
                <p className="text-gray-500">Project 3</p>
              </div>
            </div>

            <Link
              href="/portfolio"
              className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What Our Clients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Professional, reliable, and the results exceeded our
                expectations. Our backyard is now our favorite place to spend
                time!"
              </p>
              <p className="font-semibold text-gray-900">- Sarah M.</p>
              <p className="text-sm text-gray-500">Richmond, VA</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "From the initial quote to project completion, everything was
                transparent and professional. Highly recommend!"
              </p>
              <p className="font-semibold text-gray-900">- Michael T.</p>
              <p className="text-sm text-gray-500">Glen Allen, VA</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The team transformed our dated landscape into a modern
                masterpiece. Worth every penny!"
              </p>
              <p className="font-semibold text-gray-900">- Jennifer L.</p>
              <p className="text-sm text-gray-500">Midlothian, VA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-emerald-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-emerald-100 text-xl mb-8 max-w-2xl mx-auto">
            We're here to help. Reach out and let's discuss your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-white text-emerald-800 px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Contact Us
            </Link>
            <a
              href="tel:+11234567890"
              className="inline-block bg-emerald-700 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-600 transition-all border-2 border-emerald-600"
            >
              Call (123) 456-7890
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
