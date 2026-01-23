"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaPaperPlane } from "react-icons/fa";
import {
  quoteRequestSchema,
  type QuoteRequestData,
  serviceOptions,
  propertySizeOptions,
  budgetRangeOptions,
  contactMethodOptions,
} from "@/lib/schemas/forms";

type AnimationState = "form" | "morphing" | "sealed" | "sending" | "sent";

export default function QuoteRequestForm() {
  const [animationState, setAnimationState] =
    useState<AnimationState>("form");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteRequestData>({
    resolver: zodResolver(quoteRequestSchema),
  });

  const onSubmit = async (data: QuoteRequestData) => {
    setIsSubmitting(true);

    try {
      // Call API
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send quote request");

      // Start envelope animation
      setAnimationState("morphing");
      await new Promise((resolve) => setTimeout(resolve, 600));

      setAnimationState("sealed");
      await new Promise((resolve) => setTimeout(resolve, 400));

      setAnimationState("sending");
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setAnimationState("sent");

      // Reset form after showing success
      setTimeout(() => {
        reset();
        setAnimationState("form");
        setIsSubmitting(false);
      }, 4000);
    } catch (error) {
      console.error("Error sending quote request:", error);
      setIsSubmitting(false);
      setAnimationState("form");
      alert("Failed to send quote request. Please try again.");
    }
  };

  // Animation variants (same as ContactForm)
  const containerVariants = {
    form: {
      scale: 1,
      rotate: 0,
      borderRadius: "0.75rem",
      transition: { duration: 0.3 },
    },
    morphing: {
      scale: 0.9,
      rotate: -2,
      borderRadius: "0.5rem",
      transition: { duration: 0.6, ease: "easeInOut" },
    },
    sealed: {
      scale: 0.85,
      rotate: 0,
      transition: { duration: 0.4 },
    },
    sending: {
      y: -1000,
      rotate: 15,
      scale: 0.6,
      opacity: 0,
      transition: { duration: 1, ease: "easeIn" },
    },
    sent: {
      opacity: 0,
    },
  };

  const envelopeFlapVariants = {
    form: { scaleY: 0, originY: 0 },
    morphing: { scaleY: 0, originY: 0 },
    sealed: {
      scaleY: 1,
      originY: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const stampVariants = {
    form: { scale: 0, opacity: 0 },
    morphing: { scale: 0, opacity: 0 },
    sealed: {
      scale: 1,
      opacity: 1,
      transition: { delay: 0.2, duration: 0.3 },
    },
  };

  return (
    <div className="relative min-h-[800px] flex items-center justify-center">
      <AnimatePresence mode="wait">
        {animationState === "sent" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <FaCheckCircle className="text-7xl text-emerald-600 mx-auto mb-6" />
            </motion.div>
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              Quote Request Received!
            </h3>
            <p className="text-lg text-gray-600 mb-2">
              We're preparing your custom quote.
            </p>
            <p className="text-gray-500">
              Expect a detailed response within 24 hours.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="envelope-container"
            variants={containerVariants}
            initial="form"
            animate={animationState}
            className="relative w-full max-w-4xl"
          >
            {/* Envelope Flap */}
            {animationState !== "form" && (
              <motion.div
                variants={envelopeFlapVariants}
                className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-700 to-emerald-600 z-20"
                style={{
                  clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                }}
              />
            )}

            {/* Stamp */}
            {animationState !== "form" && (
              <motion.div
                variants={stampVariants}
                className="absolute top-4 right-4 z-30"
              >
                <div className="bg-red-600 text-white p-2 rounded border-2 border-red-700 rotate-12">
                  <FaPaperPlane className="text-2xl" />
                </div>
              </motion.div>
            )}

            {/* Form Content */}
            <motion.div
              className="bg-white p-8 shadow-2xl relative overflow-hidden"
              style={{
                borderRadius:
                  animationState === "form" ? "0.75rem" : "0.5rem",
              }}
            >
              {/* Envelope styling overlays */}
              {animationState !== "form" && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-white pointer-events-none" />
                  <div className="absolute inset-x-0 top-1/2 h-px bg-emerald-200 pointer-events-none" />
                </>
              )}

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6 relative z-10"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Request Your Free Quote
                  </h2>
                  <p className="text-gray-600">
                    Provide some details about your project and we'll prepare a
                    custom quote
                  </p>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      {...register("name")}
                      type="text"
                      id="name"
                      disabled={animationState !== "form"}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                      placeholder="John Smith"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      id="email"
                      disabled={animationState !== "form"}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      id="phone"
                      disabled={animationState !== "form"}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                      placeholder="(123) 456-7890"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Preferred Contact */}
                  <div>
                    <label
                      htmlFor="preferredContact"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Preferred Contact Method *
                    </label>
                    <select
                      {...register("preferredContact")}
                      id="preferredContact"
                      disabled={animationState !== "form"}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                    >
                      <option value="">Select method...</option>
                      {contactMethodOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.preferredContact && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.preferredContact.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Property Information */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Property Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Property Address */}
                    <div className="md:col-span-2">
                      <label
                        htmlFor="propertyAddress"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Property Address *
                      </label>
                      <input
                        {...register("propertyAddress")}
                        type="text"
                        id="propertyAddress"
                        disabled={animationState !== "form"}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                        placeholder="123 Main St, Richmond, VA 23220"
                      />
                      {errors.propertyAddress && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.propertyAddress.message}
                        </p>
                      )}
                    </div>

                    {/* Property Size */}
                    <div>
                      <label
                        htmlFor="propertySize"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Property Size *
                      </label>
                      <select
                        {...register("propertySize")}
                        id="propertySize"
                        disabled={animationState !== "form"}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                      >
                        <option value="">Select size...</option>
                        {propertySizeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.propertySize && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.propertySize.message}
                        </p>
                      )}
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label
                        htmlFor="budgetRange"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Budget Range (Optional)
                      </label>
                      <select
                        {...register("budgetRange")}
                        id="budgetRange"
                        disabled={animationState !== "form"}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                      >
                        <option value="">Select range...</option>
                        {budgetRangeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Services Needed * (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {serviceOptions
                      .filter((opt) => opt.value !== "other")
                      .map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-emerald-50 transition-colors border border-gray-200"
                        >
                          <input
                            {...register("services")}
                            type="checkbox"
                            value={option.value}
                            disabled={animationState !== "form"}
                            className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                          />
                          <span className="text-sm text-gray-700">
                            {option.label}
                          </span>
                        </label>
                      ))}
                  </div>
                  {errors.services && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.services.message}
                    </p>
                  )}
                </div>

                {/* Consultation Date */}
                <div>
                  <label
                    htmlFor="consultationDate"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Preferred Consultation Date (Optional)
                  </label>
                  <input
                    {...register("consultationDate")}
                    type="date"
                    id="consultationDate"
                    disabled={animationState !== "form"}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Project Details *
                  </label>
                  <textarea
                    {...register("message")}
                    id="message"
                    rows={5}
                    disabled={animationState !== "form"}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors disabled:bg-gray-100 resize-none"
                    placeholder="Tell us about your project goals, timeline, any specific requirements..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting || animationState !== "form"}
                  className="w-full bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-lg hover:shadow-xl"
                  whileHover={{ scale: animationState === "form" ? 1.02 : 1 }}
                  whileTap={{ scale: animationState === "form" ? 0.98 : 1 }}
                >
                  {isSubmitting ? "Sending..." : "Get My Free Quote"}
                </motion.button>

                <p className="text-center text-sm text-gray-500">
                  No obligation • Free consultation • 24-hour response
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
