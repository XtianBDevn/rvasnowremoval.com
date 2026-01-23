export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  category: string;
  location: string;
  date: Date;
  services: string[]; // Service slugs
  testimonial?: {
    text: string;
    author: string;
    rating: number;
  };
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "proj-001",
    title: "Modern Backyard Transformation",
    description:
      "Complete backyard renovation featuring a custom paver patio, built-in fire pit, and native plant landscaping. This project turned an unused lawn into a stunning outdoor living space perfect for entertaining.",
    beforeImage: "/images/gallery/proj-001-before.jpg",
    afterImage: "/images/gallery/proj-001-after.jpg",
    category: "hardscaping",
    location: "Richmond, VA",
    date: new Date("2024-08-15"),
    services: ["landscape-design", "hardscaping"],
    testimonial: {
      text: "Our backyard is now our favorite place to spend time. The team exceeded all expectations!",
      author: "Sarah M.",
      rating: 5,
    },
    featured: true,
  },
  {
    id: "proj-002",
    title: "Front Yard Curb Appeal Upgrade",
    description:
      "Enhanced curb appeal with professional landscape design, fresh mulch beds, ornamental shrubs, and a custom walkway leading to the front entrance.",
    beforeImage: "/images/gallery/proj-002-before.jpg",
    afterImage: "/images/gallery/proj-002-after.jpg",
    category: "landscape-design",
    location: "Glen Allen, VA",
    date: new Date("2024-07-22"),
    services: ["landscape-design", "lawn-maintenance"],
    testimonial: {
      text: "The transformation is incredible. Our home has never looked better!",
      author: "Michael T.",
      rating: 5,
    },
    featured: true,
  },
  {
    id: "proj-003",
    title: "Outdoor Kitchen & Patio",
    description:
      "Custom outdoor kitchen with built-in grill, countertops, and seating area. Includes pergola for shade and ambient lighting for evening entertaining.",
    beforeImage: "/images/gallery/proj-003-before.jpg",
    afterImage: "/images/gallery/proj-003-after.jpg",
    category: "hardscaping",
    location: "Midlothian, VA",
    date: new Date("2024-06-10"),
    services: ["hardscaping", "landscape-design"],
    testimonial: {
      text: "We practically live outside now! The outdoor kitchen is a game changer.",
      author: "Jennifer L.",
      rating: 5,
    },
    featured: true,
  },
  {
    id: "proj-004",
    title: "Irrigation System Installation",
    description:
      "Smart irrigation system covering entire property with zone-based watering, rain sensors, and mobile app control. Reduced water usage by 40%.",
    beforeImage: "/images/gallery/proj-004-before.jpg",
    afterImage: "/images/gallery/proj-004-after.jpg",
    category: "irrigation",
    location: "Richmond, VA",
    date: new Date("2024-09-05"),
    services: ["irrigation"],
    featured: false,
  },
  {
    id: "proj-005",
    title: "Overgrown Yard Renovation",
    description:
      "Complete landscape cleanup and renovation. Removed overgrown shrubs, established new lawn, added structured garden beds with seasonal plantings.",
    beforeImage: "/images/gallery/proj-005-before.jpg",
    afterImage: "/images/gallery/proj-005-after.jpg",
    category: "lawn-maintenance",
    location: "Henrico, VA",
    date: new Date("2024-05-18"),
    services: ["seasonal-cleanup", "lawn-maintenance", "landscape-design"],
    testimonial: {
      text: "They took our jungle and turned it into a park. Amazing work!",
      author: "David R.",
      rating: 5,
    },
    featured: false,
  },
  {
    id: "proj-006",
    title: "Retaining Wall & Hillside Garden",
    description:
      "Multi-tiered retaining wall system to manage slope erosion. Terraced garden beds with drought-tolerant plantings and decorative stone accents.",
    beforeImage: "/images/gallery/proj-006-before.jpg",
    afterImage: "/images/gallery/proj-006-after.jpg",
    category: "hardscaping",
    location: "Richmond, VA",
    date: new Date("2024-08-01"),
    services: ["hardscaping", "landscape-design"],
    featured: false,
  },
  {
    id: "proj-007",
    title: "Mature Tree Pruning & Care",
    description:
      "Professional pruning of large oak and maple trees. Crown thinning, deadwood removal, and health assessment to preserve these beautiful mature specimens.",
    beforeImage: "/images/gallery/proj-007-before.jpg",
    afterImage: "/images/gallery/proj-007-after.jpg",
    category: "tree-care",
    location: "Glen Allen, VA",
    date: new Date("2024-04-12"),
    services: ["tree-shrub-care"],
    featured: false,
  },
  {
    id: "proj-008",
    title: "Pool Deck & Landscape Integration",
    description:
      "Custom paver pool deck with integrated landscape lighting. Tropical plantings for privacy and ambiance. Complete outdoor oasis transformation.",
    beforeImage: "/images/gallery/proj-008-before.jpg",
    afterImage: "/images/gallery/proj-008-after.jpg",
    category: "hardscaping",
    location: "Midlothian, VA",
    date: new Date("2024-07-08"),
    services: ["hardscaping", "landscape-design", "irrigation"],
    testimonial: {
      text: "Our pool area went from basic to resort-quality. Worth every penny!",
      author: "Amy K.",
      rating: 5,
    },
    featured: true,
  },
  {
    id: "proj-009",
    title: "Spring Garden Cleanup & Refresh",
    description:
      "Comprehensive spring cleanup including bed edging, mulch refresh, perennial division, and seasonal color installation. Annual maintenance package.",
    beforeImage: "/images/gallery/proj-009-before.jpg",
    afterImage: "/images/gallery/proj-009-after.jpg",
    category: "seasonal-cleanup",
    location: "Richmond, VA",
    date: new Date("2024-03-25"),
    services: ["seasonal-cleanup", "lawn-maintenance"],
    featured: false,
  },
  {
    id: "proj-010",
    title: "Flagstone Pathway & Garden Beds",
    description:
      "Natural flagstone pathway winding through newly designed garden beds. Native perennials, ornamental grasses, and seasonal interest plantings.",
    beforeImage: "/images/gallery/proj-010-before.jpg",
    afterImage: "/images/gallery/proj-010-after.jpg",
    category: "hardscaping",
    location: "Glen Allen, VA",
    date: new Date("2024-06-30"),
    services: ["hardscaping", "landscape-design"],
    featured: false,
  },
  {
    id: "proj-011",
    title: "Privacy Hedge Installation",
    description:
      "Strategic placement of fast-growing privacy hedges (Leyland Cypress and Green Giant Arborvitae) to screen neighboring properties while maintaining aesthetic appeal.",
    beforeImage: "/images/gallery/proj-011-before.jpg",
    afterImage: "/images/gallery/proj-011-after.jpg",
    category: "tree-care",
    location: "Henrico, VA",
    date: new Date("2024-04-20"),
    services: ["tree-shrub-care", "landscape-design"],
    featured: false,
  },
  {
    id: "proj-012",
    title: "Front Entrance Paver Redesign",
    description:
      "Complete front entrance transformation with custom paver pattern, accent lighting, and symmetrical foundation plantings for dramatic curb appeal.",
    beforeImage: "/images/gallery/proj-012-before.jpg",
    afterImage: "/images/gallery/proj-012-after.jpg",
    category: "hardscaping",
    location: "Midlothian, VA",
    date: new Date("2024-09-15"),
    services: ["hardscaping", "landscape-design"],
    testimonial: {
      text: "Our home looks like it belongs in a magazine now. The attention to detail is incredible.",
      author: "Robert P.",
      rating: 5,
    },
    featured: true,
  },
];

// Helper functions
export function getGalleryItemById(id: string): GalleryItem | undefined {
  return galleryItems.find((item) => item.id === id);
}

export function getGalleryItemsByCategory(
  category: string
): GalleryItem[] {
  if (category === "all") return galleryItems;
  return galleryItems.filter((item) => item.category === category);
}

export function getFeaturedGalleryItems(): GalleryItem[] {
  return galleryItems.filter((item) => item.featured === true);
}

export function getGalleryItemsByService(serviceSlug: string): GalleryItem[] {
  return galleryItems.filter((item) => item.services.includes(serviceSlug));
}

// Gallery categories
export const galleryCategories = [
  { id: "all", name: "All Projects", count: galleryItems.length },
  {
    id: "landscape-design",
    name: "Landscape Design",
    count: galleryItems.filter((item) => item.category === "landscape-design")
      .length,
  },
  {
    id: "hardscaping",
    name: "Hardscaping",
    count: galleryItems.filter((item) => item.category === "hardscaping")
      .length,
  },
  {
    id: "lawn-maintenance",
    name: "Lawn Care",
    count: galleryItems.filter((item) => item.category === "lawn-maintenance")
      .length,
  },
  {
    id: "irrigation",
    name: "Irrigation",
    count: galleryItems.filter((item) => item.category === "irrigation").length,
  },
  {
    id: "tree-care",
    name: "Tree & Shrub Care",
    count: galleryItems.filter((item) => item.category === "tree-care").length,
  },
  {
    id: "seasonal-cleanup",
    name: "Seasonal Cleanup",
    count: galleryItems.filter((item) => item.category === "seasonal-cleanup")
      .length,
  },
];
