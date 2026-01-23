import { Metadata } from "next";
import Link from "next/link";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import GalleryGrid from "@/components/ui/GalleryGrid";
import { galleryItems, getFeaturedGalleryItems } from "@/lib/data/gallery";

export const metadata: Metadata = {
  title: "Portfolio | Albus Landscape Artisans",
  description:
    "Browse our portfolio of completed landscaping projects in Richmond, VA. See before and after transformations of landscape design, hardscaping, lawn care, and more.",
  keywords: [
    "landscaping portfolio",
    "Richmond VA landscaping",
    "before and after landscaping",
    "landscape transformations",
    "hardscaping projects",
  ],
};

export default function PortfolioPage() {
  const featuredProjects = getFeaturedGalleryItems();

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
                {galleryItems.length}+ Completed Projects
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our Portfolio
            </h1>

            <p className="text-xl md:text-2xl text-emerald-50 leading-relaxed mb-8">
              Explore our collection of stunning landscape transformations.
              Interactive before & after views showcase the quality and
              craftsmanship we bring to every project.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-emerald-100">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" />
                <span>Real Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" />
                <span>Verified Results</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" />
                <span>Client Testimonials</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Highlight */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most impressive transformations showcasing the full range of
              our capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-emerald-50 p-6 rounded-xl shadow-md"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FaStar className="text-amber-400" />
                  <h3 className="text-xl font-bold text-gray-900">
                    {project.title}
                  </h3>
                </div>
                <p className="text-gray-700 mb-2">{project.location}</p>
                {project.testimonial && (
                  <div className="flex">
                    {[...Array(project.testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-amber-400 text-sm" />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Gallery Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              All Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our complete portfolio. Click on any project to see full
              details and drag the slider to compare before & after images.
            </p>
          </div>

          <GalleryGrid items={galleryItems} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                {galleryItems.length}+
              </div>
              <p className="text-gray-600 font-semibold">
                Completed Projects
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                500+
              </div>
              <p className="text-gray-600 font-semibold">Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                15+
              </div>
              <p className="text-gray-600 font-semibold">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                100%
              </div>
              <p className="text-gray-600 font-semibold">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            What Our Clients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {galleryItems
              .filter((item) => item.testimonial)
              .slice(0, 6)
              .map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <div className="flex mb-3">
                    {[...Array(item.testimonial!.rating)].map((_, i) => (
                      <FaStar key={i} className="text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "{item.testimonial!.text}"
                  </p>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-gray-900">
                      {item.testimonial!.author}
                    </p>
                    <p className="text-sm text-gray-500">{item.title}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-emerald-100 text-xl mb-8 max-w-2xl mx-auto">
            Let's create your dream landscape. Get a free quote and
            consultation today.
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
