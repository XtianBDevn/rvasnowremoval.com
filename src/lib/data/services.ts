import {
  FaSnowplow,
  FaBuilding,
  FaHome,
  FaTint,
  FaWalking,
  FaFileContract,
} from "react-icons/fa";
import { IconType } from "react-icons";

export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  icon: IconType;
  shortDescription: string;
  longDescription: string;
  image: string;
  features: string[];
  benefits: string[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  pricing: {
    starting: string;
    note: string;
  };
  faq: {
    question: string;
    answer: string;
  }[];
}

export const servicesData: ServiceData[] = [
  {
    id: "emergency-snow-plowing",
    slug: "emergency-snow-plowing",
    title: "Emergency Snow Plowing",
    icon: FaSnowplow,
    shortDescription:
      "24/7 emergency response snow plowing when you need it most. Fast dispatch, professional equipment, guaranteed results.",
    longDescription:
      "When winter storms hit Richmond, you need a team you can count on around the clock. Our emergency snow plowing service operates 24/7, with crews standing by to respond within 30-60 minutes of your call. We use commercial-grade equipment and experienced operators to clear your property quickly and safely, no matter when the storm strikes.",
    image: "/images/services/emergency-plowing.jpg",
    features: [
      "24/7 Emergency Dispatch",
      "30-60 Minute Response Time",
      "Commercial-Grade Plow Trucks",
      "GPS Fleet Tracking",
      "Real-Time Storm Monitoring",
      "Priority Response for Contracts",
      "Multi-Pass Clearing",
      "Post-Storm Cleanup",
    ],
    benefits: [
      "Never get stranded by a winter storm",
      "Maintain business operations during snow events",
      "Reduce liability from uncleared snow",
      "Peace of mind with guaranteed response",
      "Professional equipment handles any accumulation",
    ],
    process: [
      {
        step: 1,
        title: "Emergency Call",
        description:
          "Call our 24/7 hotline or trigger your contract's automatic dispatch when snow reaches your threshold.",
      },
      {
        step: 2,
        title: "Rapid Dispatch",
        description:
          "Our closest available crew is dispatched immediately with GPS routing for fastest arrival.",
      },
      {
        step: 3,
        title: "Professional Clearing",
        description:
          "Experienced operators clear your property efficiently with commercial equipment and proven techniques.",
      },
      {
        step: 4,
        title: "Verification & Follow-up",
        description:
          "We verify complete clearing and schedule return visits as needed for ongoing storms.",
      },
    ],
    pricing: {
      starting: "$150/visit",
      note: "Emergency rates apply. Contract customers receive priority response and discounted rates. Pricing varies by property size and accumulation.",
    },
    faq: [
      {
        question: "How quickly can you respond to an emergency?",
        answer:
          "Our typical response time is 30-60 minutes within our primary service area. During major storms, contract customers receive priority, but we work to serve all customers as quickly as possible.",
      },
      {
        question: "Do you work overnight?",
        answer:
          "Yes! Our crews operate 24/7 during snow events. Many commercial customers prefer overnight clearing so their lots are ready for business in the morning.",
      },
      {
        question: "What if the storm continues after you plow?",
        answer:
          "We offer continuous service during extended storms. We'll return as often as needed to keep accumulation manageable, especially for contract customers.",
      },
    ],
  },
  {
    id: "commercial-snow-removal",
    slug: "commercial-snow-removal",
    title: "Commercial Snow Removal",
    icon: FaBuilding,
    shortDescription:
      "Complete snow management for businesses, shopping centers, office parks, and industrial properties.",
    longDescription:
      "Keep your business accessible and your customers safe with our comprehensive commercial snow removal services. We handle properties of all sizes, from small retail locations to large industrial complexes and shopping centers. Our commercial team uses heavy equipment, experienced operators, and proven protocols to minimize downtime and liability.",
    image: "/images/services/commercial-snow.jpg",
    features: [
      "Large Parking Lot Clearing",
      "Loading Dock & Ramp Service",
      "Handicap Space Priority",
      "Storm Water Drain Protection",
      "Snow Stacking & Relocation",
      "24/7 Monitoring & Dispatch",
      "Detailed Service Documentation",
      "Certificate of Insurance",
    ],
    benefits: [
      "Maintain business operations during storms",
      "Reduce slip-and-fall liability exposure",
      "Keep employees and customers safe",
      "Professional documentation for insurance",
      "Scalable service for any property size",
    ],
    process: [
      {
        step: 1,
        title: "Site Assessment",
        description:
          "We survey your property to identify priorities, obstacles, drainage, and optimal snow stacking locations.",
      },
      {
        step: 2,
        title: "Custom Plan",
        description:
          "Develop a tailored snow management plan with trigger depths, priorities, and communication protocols.",
      },
      {
        step: 3,
        title: "Storm Response",
        description:
          "When snow hits your trigger depth, our crews deploy automatically with no call needed from you.",
      },
      {
        step: 4,
        title: "Documentation",
        description:
          "Receive timestamped photos and service logs for each visit - critical for liability protection.",
      },
    ],
    pricing: {
      starting: "$500/visit",
      note: "Commercial pricing based on lot size, complexity, and service level. Seasonal contracts offer significant savings and guaranteed response.",
    },
    faq: [
      {
        question: "Can you handle large shopping center lots?",
        answer:
          "Absolutely. We have heavy equipment including front-end loaders and multiple plow trucks that can efficiently clear properties of any size.",
      },
      {
        question: "Do you provide documentation for liability purposes?",
        answer:
          "Yes. Every service visit includes timestamped photos, GPS logs, and detailed service records that can be crucial for liability protection.",
      },
      {
        question: "What about 24-hour businesses?",
        answer:
          "We work with your schedule to minimize disruption. Many clients prefer overnight service, but we can accommodate any operational needs.",
      },
    ],
  },
  {
    id: "residential-snow-removal",
    slug: "residential-snow-removal",
    title: "Residential Snow Removal",
    icon: FaHome,
    shortDescription:
      "Professional driveway and residential property clearing so you can stay safe and get on with your day.",
    longDescription:
      "Don't risk injury shoveling or miss work because you're snowed in. Our residential snow removal service takes care of your driveway, walkways, and steps so you can focus on what matters. We offer both on-demand service and seasonal contracts for worry-free winter coverage.",
    image: "/images/services/residential-snow.jpg",
    features: [
      "Driveway Clearing",
      "Front Walk & Steps",
      "Garage Apron Service",
      "Mailbox Access Clearing",
      "Careful Landscaping Protection",
      "Quiet Equipment Options",
      "Senior Citizen Discounts",
      "Flexible Scheduling",
    ],
    benefits: [
      "Avoid injury from shoveling",
      "Never miss work due to snow",
      "Keep your family safe getting in and out",
      "Protect your back and heart health",
      "More time for what matters to you",
    ],
    process: [
      {
        step: 1,
        title: "Service Request",
        description:
          "Call, text, or use our app to request service. Contract customers are served automatically at trigger depth.",
      },
      {
        step: 2,
        title: "Scheduled Service",
        description:
          "We route our crews efficiently to serve your neighborhood, typically within 2-4 hours of storm end.",
      },
      {
        step: 3,
        title: "Complete Clearing",
        description:
          "Your driveway, walkways, and steps are cleared down to pavement with careful attention to landscaping.",
      },
      {
        step: 4,
        title: "Notification",
        description:
          "Receive a text or email confirmation when service is complete.",
      },
    ],
    pricing: {
      starting: "$45/visit",
      note: "Residential pricing based on driveway size and services needed. Seasonal contracts start at $299 and include unlimited visits.",
    },
    faq: [
      {
        question: "How soon after the storm will you come?",
        answer:
          "We aim to complete all residential properties within 4-6 hours of storm end. Contract customers receive priority service.",
      },
      {
        question: "Do you offer seasonal contracts?",
        answer:
          "Yes! Our seasonal contracts provide worry-free coverage for the entire winter. You pay one price and we handle every storm, no matter how many.",
      },
      {
        question: "Will you damage my lawn or landscaping?",
        answer:
          "Our operators are trained to be careful around landscaping. We use markers when possible and adjust blade heights to protect your property.",
      },
    ],
  },
  {
    id: "de-icing-salting",
    slug: "de-icing-salting",
    title: "De-Icing & Salting",
    icon: FaTint,
    shortDescription:
      "Professional ice control with rock salt, treated salt, and liquid de-icers for maximum safety.",
    longDescription:
      "Ice is often more dangerous than snow. Our professional de-icing services use the right products for the conditions - from traditional rock salt to treated salt blends and liquid de-icers that work in extreme cold. We can apply preventatively before storms or reactively after, keeping your property safe from slip-and-fall hazards.",
    image: "/images/services/de-icing.jpg",
    features: [
      "Rock Salt Application",
      "Treated Salt Blends",
      "Liquid De-Icer Pre-Treatment",
      "Calcium Chloride for Extreme Cold",
      "Eco-Friendly Options Available",
      "Calibrated Spreaders",
      "Targeted Application",
      "Reapplication as Needed",
    ],
    benefits: [
      "Prevent ice formation before it starts",
      "Reduce slip-and-fall accidents",
      "Effective in temperatures to -25°F",
      "Protect property from liability",
      "Faster ice melt than DIY products",
    ],
    process: [
      {
        step: 1,
        title: "Conditions Assessment",
        description:
          "We monitor weather and surface temperatures to determine optimal treatment timing and products.",
      },
      {
        step: 2,
        title: "Product Selection",
        description:
          "Choose the right de-icer based on temperature, surface type, and environmental considerations.",
      },
      {
        step: 3,
        title: "Calibrated Application",
        description:
          "Apply appropriate amounts using professional spreaders - enough to be effective without waste.",
      },
      {
        step: 4,
        title: "Monitoring & Reapplication",
        description:
          "Monitor conditions and reapply as needed, especially during freezing rain or prolonged cold.",
      },
    ],
    pricing: {
      starting: "$75/application",
      note: "De-icing pricing based on square footage treated. Often bundled with plowing services for complete winter protection.",
    },
    faq: [
      {
        question: "What's the difference between salt types?",
        answer:
          "Rock salt works to about 15°F. Treated salt and calcium chloride work in colder temps down to -25°F. We select the right product for conditions.",
      },
      {
        question: "Can de-icer damage my concrete?",
        answer:
          "Proper application minimizes risk. We use calibrated spreaders to apply appropriate amounts. For new concrete (under 1 year), we recommend calcium-based products.",
      },
      {
        question: "Do you offer pre-treatment before storms?",
        answer:
          "Yes! Pre-treatment with liquid de-icer before a storm prevents ice from bonding to surfaces, making clearing easier and safer.",
      },
    ],
  },
  {
    id: "sidewalk-clearing",
    slug: "sidewalk-clearing",
    title: "Sidewalk & Walkway Clearing",
    icon: FaWalking,
    shortDescription:
      "Professional clearing of sidewalks, steps, and pedestrian areas with hand tools and walk-behind equipment.",
    longDescription:
      "Sidewalks and walkways require careful attention that plow trucks can't provide. Our sidewalk crews use professional snow blowers, shovels, and ice control products to clear pedestrian areas safely and thoroughly. Essential for businesses, HOAs, and any property with significant foot traffic.",
    image: "/images/services/sidewalk-clearing.jpg",
    features: [
      "Public Sidewalk Clearing",
      "Building Entry & Steps",
      "ADA Ramp Compliance",
      "Hand Shoveling Detail Work",
      "Walk-Behind Snow Blowers",
      "Salt & Sand Application",
      "Building Perimeter Paths",
      "Emergency Exit Access",
    ],
    benefits: [
      "Meet municipal sidewalk ordinances",
      "Maintain ADA accessibility",
      "Reduce pedestrian slip-and-fall risk",
      "Professional attention to detail",
      "Protect building entries and steps",
    ],
    process: [
      {
        step: 1,
        title: "Area Identification",
        description:
          "Map all sidewalks, walkways, steps, ramps, and pedestrian areas requiring service.",
      },
      {
        step: 2,
        title: "Equipment Selection",
        description:
          "Deploy appropriate equipment - from hand shovels for steps to walk-behind blowers for long sidewalks.",
      },
      {
        step: 3,
        title: "Thorough Clearing",
        description:
          "Clear all snow down to pavement, with extra attention to transitions, steps, and ramps.",
      },
      {
        step: 4,
        title: "Ice Control",
        description:
          "Apply appropriate de-icer to prevent refreezing and maintain safe walking conditions.",
      },
    ],
    pricing: {
      starting: "$35/100 linear feet",
      note: "Sidewalk pricing based on linear footage and complexity. Often bundled with other services for complete property coverage.",
    },
    faq: [
      {
        question: "Can you clear steps and handicap ramps?",
        answer:
          "Yes! Our crews are trained to carefully clear steps, handrails, and ADA ramps. These high-traffic, high-liability areas receive special attention.",
      },
      {
        question: "What about city sidewalk ordinances?",
        answer:
          "Most Richmond-area municipalities require property owners to clear public sidewalks within a certain time after snowfall. We help you stay compliant.",
      },
      {
        question: "Do you clear apartment complex walkways?",
        answer:
          "Absolutely. We service many apartment communities and HOAs, clearing all common walkways, building entries, and parking lot pedestrian paths.",
      },
    ],
  },
  {
    id: "seasonal-contracts",
    slug: "seasonal-contracts",
    title: "Seasonal Contracts",
    icon: FaFileContract,
    shortDescription:
      "Lock in your winter coverage with a seasonal contract. Guaranteed service, predictable pricing, priority response.",
    longDescription:
      "Smart property managers know that the best time to plan for snow is before winter arrives. Our seasonal contracts guarantee service for the entire winter season at a predictable, often discounted price. Contract customers receive priority dispatch, automatic service at trigger depths, and peace of mind knowing they're covered no matter how harsh the winter.",
    image: "/images/services/seasonal-contract.jpg",
    features: [
      "Guaranteed Service All Season",
      "Priority Emergency Response",
      "Automatic Dispatch at Trigger Depth",
      "Predictable Budgeting",
      "No Per-Visit Invoicing",
      "Free Pre-Season Site Assessment",
      "Dedicated Account Manager",
      "Early Bird Discounts",
    ],
    benefits: [
      "Lock in pricing before winter",
      "Never worry about service availability",
      "Priority response during major storms",
      "Simplified budgeting - one payment",
      "Save 15-30% vs. per-visit pricing",
    ],
    process: [
      {
        step: 1,
        title: "Pre-Season Consultation",
        description:
          "Meet before winter to assess your property, discuss service levels, and establish trigger depths.",
      },
      {
        step: 2,
        title: "Custom Contract",
        description:
          "Receive a tailored contract with clear terms, pricing, and service specifications.",
      },
      {
        step: 3,
        title: "Automatic Service",
        description:
          "When snow reaches your trigger depth, we dispatch automatically - no call needed from you.",
      },
      {
        step: 4,
        title: "Season Documentation",
        description:
          "Receive comprehensive documentation of all services for your records and liability protection.",
      },
    ],
    pricing: {
      starting: "$1,500/season",
      note: "Seasonal pricing based on property size, service level, and historical snowfall. Contact us by October 15 for early bird discounts.",
    },
    faq: [
      {
        question: "What if we have a mild winter?",
        answer:
          "Seasonal contracts are a form of insurance - you pay for guaranteed availability and peace of mind. Most winters, contract customers save money vs. per-visit pricing.",
      },
      {
        question: "When should I sign up?",
        answer:
          "The earlier the better! Early bird discounts are available through October 15. After that, contracts are accepted based on capacity.",
      },
      {
        question: "What's included in a seasonal contract?",
        answer:
          "Contracts include all plowing visits at your trigger depth plus de-icing. We offer packages with sidewalk service, 24-hour coverage, and other add-ons.",
      },
    ],
  },
];

// Helper function to get service by slug
export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find((service) => service.slug === slug);
}

// Helper function to get related services (exclude current)
export function getRelatedServices(
  currentSlug: string,
  limit: number = 3
): ServiceData[] {
  return servicesData
    .filter((service) => service.slug !== currentSlug)
    .slice(0, limit);
}

// Service categories for filtering
export const serviceCategories = [
  { id: "all", name: "All Services", count: 6 },
  { id: "emergency", name: "Emergency", count: 1 },
  { id: "commercial", name: "Commercial", count: 2 },
  { id: "residential", name: "Residential", count: 2 },
  { id: "contracts", name: "Contracts", count: 1 },
];
