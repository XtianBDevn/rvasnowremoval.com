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
  propertySize: z.enum(
    ["small", "medium", "large", "xl"],
    {
      errorMap: () => ({ message: "Please select a property size" }),
    }
  ),
  preferredContact: z.enum(["phone", "email", "either"], {
    errorMap: () => ({ message: "Please select a preferred contact method" }),
  }),
  consultationDate: z.string().optional(),
  budgetRange: z
    .enum([
      "under-5k",
      "5k-10k",
      "10k-25k",
      "25k-50k",
      "50k-plus",
      "not-sure",
    ])
    .optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

export type QuoteRequestData = z.infer<typeof quoteRequestSchema>;

// Service options for dropdowns
export const serviceOptions = [
  { value: "landscape-design", label: "Landscape Design" },
  { value: "lawn-maintenance", label: "Lawn Maintenance" },
  { value: "hardscaping", label: "Hardscaping" },
  { value: "irrigation", label: "Irrigation Systems" },
  { value: "tree-shrub-care", label: "Tree & Shrub Care" },
  { value: "seasonal-cleanup", label: "Seasonal Cleanup" },
  { value: "other", label: "Other / Not Sure" },
];

// Property size options
export const propertySizeOptions = [
  { value: "small", label: "Small (< 0.25 acres)" },
  { value: "medium", label: "Medium (0.25 - 0.5 acres)" },
  { value: "large", label: "Large (0.5 - 1 acre)" },
  { value: "xl", label: "Extra Large (> 1 acre)" },
];

// Budget range options
export const budgetRangeOptions = [
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-10k", label: "$5,000 - $10,000" },
  { value: "10k-25k", label: "$10,000 - $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "not-sure", label: "Not Sure Yet" },
];

// Contact method options
export const contactMethodOptions = [
  { value: "phone", label: "Phone Call" },
  { value: "email", label: "Email" },
  { value: "either", label: "Either is Fine" },
];
