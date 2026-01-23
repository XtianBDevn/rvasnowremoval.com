import { z } from "zod";

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(
      /^[\d\s\-\(\)]+$/,
      "Phone number can only contain digits, spaces, hyphens, and parentheses"
    ),
  service: z.string().min(1, "Please select a service"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Quote Request Form Schema (extends contact form)
export const quoteRequestSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(
      /^[\d\s\-\(\)]+$/,
      "Phone number can only contain digits, spaces, hyphens, and parentheses"
    ),
  services: z
    .array(z.string())
    .min(1, "Please select at least one service")
    .max(6, "Please select up to 6 services"),
  propertyAddress: z
    .string()
    .min(5, "Please enter a valid address")
    .max(200, "Address must be less than 200 characters"),
  propertyType: z.enum(
    ["residential", "commercial", "hoa", "industrial"],
    { message: "Please select a property type" }
  ),
  preferredContact: z.enum(["phone", "email", "either"], {
    message: "Please select a preferred contact method",
  }),
  urgency: z.enum(["emergency", "scheduled", "seasonal-contract"], {
    message: "Please select urgency level",
  }),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

export type QuoteRequestData = z.infer<typeof quoteRequestSchema>;

// Service options for dropdowns
export const serviceOptions = [
  { value: "emergency-snow-plowing", label: "Emergency Snow Plowing" },
  { value: "commercial-snow-removal", label: "Commercial Snow Removal" },
  { value: "residential-snow-removal", label: "Residential Snow Removal" },
  { value: "de-icing-salting", label: "De-Icing & Salting" },
  { value: "sidewalk-clearing", label: "Sidewalk & Walkway Clearing" },
  { value: "seasonal-contracts", label: "Seasonal Contract" },
  { value: "other", label: "Other / Not Sure" },
];

// Property type options (replaces property size)
export const propertyTypeOptions = [
  { value: "residential", label: "Residential (Home/Driveway)" },
  { value: "commercial", label: "Commercial (Business/Parking Lot)" },
  { value: "hoa", label: "HOA / Multi-Family" },
  { value: "industrial", label: "Industrial / Warehouse" },
];

// Urgency options (replaces budget range)
export const urgencyOptions = [
  { value: "emergency", label: "Emergency - Need Service NOW" },
  { value: "scheduled", label: "Scheduled - Before Next Storm" },
  { value: "seasonal-contract", label: "Seasonal Contract Inquiry" },
];

// Contact method options
export const contactMethodOptions = [
  { value: "phone", label: "Phone Call" },
  { value: "email", label: "Email" },
  { value: "either", label: "Either is Fine" },
];
