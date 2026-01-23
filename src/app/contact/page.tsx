import { Metadata } from "next";
import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Albus Landscape Artisans",
  description:
    "Get in touch with Albus Landscape Artisans. Call us at (123) 456-7890 or fill out our contact form. We respond to all inquiries within 24 hours.",
  keywords: [
    "contact landscaper",
    "Richmond VA landscaping",
    "landscape consultation",
    "get quote",
  ],
};

export default function ContactPage() {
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
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-emerald-50 leading-relaxed">
              Have a question or ready to start your project? We're here to
              help bring your landscape vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {/* Phone */}
            <a
              href="tel:+11234567890"
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                <FaPhone className="text-2xl text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Call Us
              </h3>
              <p className="text-emerald-600 font-semibold">
                (123) 456-7890
              </p>
              <p className="text-sm text-gray-500 mt-1">Mon-Fri 8AM-6PM</p>
            </a>

            {/* Email */}
            <a
              href="mailto:info@albuslandscape.com"
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                <FaEnvelope className="text-2xl text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Email Us
              </h3>
              <p className="text-emerald-600 font-semibold text-sm">
                info@albuslandscape.com
              </p>
              <p className="text-sm text-gray-500 mt-1">24hr response</p>
            </a>

            {/* Address */}
            <a
              href="https://maps.google.com/?q=Richmond,VA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                <FaMapMarkerAlt className="text-2xl text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Visit Us
              </h3>
              <p className="text-gray-600 text-sm">
                Richmond, VA
                <br />
                and surrounding areas
              </p>
            </a>

            {/* Hours */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <FaClock className="text-2xl text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Business Hours
              </h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p>Mon-Fri: 8AM - 6PM</p>
                <p>Sat: 9AM - 4PM</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto mb-12 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Send Us a Message
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and watch the magic happen! We'll respond
              within 24 hours.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-0 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="bg-gray-300 h-96 rounded-xl overflow-hidden flex items-center justify-center">
            <div className="text-center">
              <FaMapMarkerAlt className="text-6xl text-gray-500 mx-auto mb-4" />
              <p className="text-gray-600 font-semibold">
                Interactive Map Coming Soon
              </p>
              <p className="text-sm text-gray-500">
                Serving Richmond, VA and surrounding areas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Quick Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  How quickly do you respond?
                </h3>
                <p className="text-gray-700">
                  We respond to all inquiries within 24 hours, typically much
                  sooner during business hours.
                </p>
              </div>

              <div className="bg-emerald-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Do you offer free consultations?
                </h3>
                <p className="text-gray-700">
                  Yes! We provide free, no-obligation consultations for all
                  potential projects.
                </p>
              </div>

              <div className="bg-emerald-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  What areas do you serve?
                </h3>
                <p className="text-gray-700">
                  We serve Richmond, VA and surrounding areas within a 30-mile
                  radius.
                </p>
              </div>

              <div className="bg-emerald-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Can I get a quote online?
                </h3>
                <p className="text-gray-700">
                  Absolutely!{" "}
                  <Link
                    href="/quote"
                    className="text-emerald-600 font-semibold hover:underline"
                  >
                    Request a detailed quote
                  </Link>{" "}
                  and we'll prepare a custom estimate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Quote CTA */}
      <section className="bg-emerald-800 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prefer a Detailed Quote?
            </h2>
            <p className="text-emerald-100 text-xl mb-8">
              Get a comprehensive quote for your specific project needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/quote"
                className="inline-block bg-white text-emerald-800 px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Get Free Quote
              </Link>

              <div className="flex items-center gap-4">
                <span className="text-emerald-100">Follow us:</span>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-700 p-3 rounded-full hover:bg-emerald-600 transition-colors"
                >
                  <FaFacebook className="text-white text-xl" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-700 p-3 rounded-full hover:bg-emerald-600 transition-colors"
                >
                  <FaInstagram className="text-white text-xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
