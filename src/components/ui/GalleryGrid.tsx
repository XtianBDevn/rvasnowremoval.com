"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaMapMarkerAlt, FaCalendar, FaStar } from "react-icons/fa";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { GalleryItem, galleryCategories } from "@/lib/data/gallery";

interface GalleryGridProps {
  items: GalleryItem[];
  initialCategory?: string;
}

export default function GalleryGrid({
  items,
  initialCategory = "all",
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  // Filter items based on selected category
  const filteredItems =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {galleryCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              selectedCategory === category.id
                ? "bg-emerald-600 text-white shadow-lg scale-105"
                : "bg-white text-gray-700 hover:bg-emerald-50 shadow-md"
            }`}
          >
            {category.name}
            <span className="ml-2 text-sm opacity-75">({category.count})</span>
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image Slider */}
              <div
                className="cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  alt={item.title}
                  className="rounded-t-xl"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Featured Badge */}
                {item.featured && (
                  <div className="inline-flex items-center bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold mb-3">
                    <FaStar className="mr-1" />
                    Featured Project
                  </div>
                )}

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {item.description}
                </p>

                {/* Meta Information */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-emerald-600" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaCalendar className="text-emerald-600" />
                    <span>
                      {item.date.toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Testimonial (if available) */}
                {item.testimonial && (
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex mb-2">
                      {[...Array(item.testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-amber-400 text-sm" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic line-clamp-2">
                      "{item.testimonial.text}"
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      - {item.testimonial.author}
                    </p>
                  </div>
                )}

                {/* View Details Button */}
                <button
                  onClick={() => setSelectedItem(item)}
                  className="mt-4 w-full bg-emerald-50 text-emerald-600 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  View Full Details
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* No Results */}
      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-400 font-semibold">
            No projects found in this category
          </p>
        </div>
      )}

      {/* Modal for Full Details */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors z-10"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Modal Content */}
              <div className="p-8">
                {/* Before/After Slider */}
                <BeforeAfterSlider
                  beforeImage={selectedItem.beforeImage}
                  afterImage={selectedItem.afterImage}
                  alt={selectedItem.title}
                  className="mb-6"
                />

                {/* Project Details */}
                <div className="space-y-4">
                  {selectedItem.featured && (
                    <div className="inline-flex items-center bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-bold">
                      <FaStar className="mr-1" />
                      Featured Project
                    </div>
                  )}

                  <h2 className="text-4xl font-bold text-gray-900">
                    {selectedItem.title}
                  </h2>

                  <div className="flex items-center gap-6 text-gray-600">
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-emerald-600" />
                      <span>{selectedItem.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendar className="text-emerald-600" />
                      <span>
                        {selectedItem.date.toLocaleDateString("en-US", {
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <p className="text-lg text-gray-700 leading-relaxed">
                    {selectedItem.description}
                  </p>

                  {/* Services Used */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Services Provided
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.services.map((service) => (
                        <span
                          key={service}
                          className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold"
                        >
                          {service
                            .split("-")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  {selectedItem.testimonial && (
                    <div className="bg-emerald-50 p-6 rounded-xl">
                      <div className="flex mb-3">
                        {[...Array(selectedItem.testimonial.rating)].map(
                          (_, i) => (
                            <FaStar key={i} className="text-amber-400" />
                          )
                        )}
                      </div>
                      <p className="text-lg text-gray-700 italic mb-3">
                        "{selectedItem.testimonial.text}"
                      </p>
                      <p className="font-semibold text-gray-900">
                        - {selectedItem.testimonial.author}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
