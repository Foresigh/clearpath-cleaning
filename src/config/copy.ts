import type { IconName } from "@/components/Icons";

/**
 * The client's website copy, kept verbatim wherever possible and shared by
 * every page that repeats it (home teasers, commercial, services lists, the
 * quote form). Edit wording here, not in the page files.
 */

export const homeIntro = {
  heading: "Your Space. Our Responsibility.",
  paragraphs: [
    "Clear Path Commercial & Residential Cleaning provides professional cleaning and facility care solutions designed to support businesses, property managers and homeowners throughout the Treasure Valley.",
    "We go beyond routine cleaning by combining personalized service, quality assurance and centralized supply management to simplify the care of your property.",
    "Our commitment is to deliver a clean, professional and welcoming environment while allowing you to focus on what matters most.",
  ],
} as const;

export const about = {
  heading: "About Clear Path",
  paragraphs: [
    "At Clear Path, we believe a well-maintained environment reflects the professionalism and values of those who occupy it.",
    "Our mission is to deliver dependable cleaning solutions through accountability, attention to detail, clear communication and personalized client care.",
    "We strive to build lasting partnerships by understanding the unique needs of every property and delivering services tailored to those needs.",
  ],
} as const;

export const commercial = {
  heading: "Our Commercial Cleaning Services",
  intro: "We serve a variety of commercial properties, including:",
  propertyTypes: [
    "Corporate offices and professional buildings",
    "Retail stores and showrooms",
    "Churches and religious facilities",
    "Fitness centers",
    "Apartment communities and common areas",
    "Financial institutions",
    "Salons and business suites",
    "Property management facilities",
  ],
  janitorial: {
    heading: "Routine Janitorial Services",
    items: [
      "Floor cleaning, vacuuming and mopping",
      "Surface cleaning and dusting",
      "Restroom cleaning and disinfection",
      "Trash removal and liner replacement",
      "Kitchen and breakroom cleaning",
      "Lobby and reception area maintenance",
      "Interior glass and mirror cleaning",
      "High-touch surface disinfection",
      "Conference room and common area cleaning",
    ],
  },
  specialized: {
    heading: "Specialized Cleaning Services",
    note: "Subject to property assessment and service availability.",
    items: [
      "Commercial deep cleaning",
      "Carpet cleaning",
      "Interior window cleaning",
      "Detailed floor care",
      "Move-in and move-out cleaning",
      "Post-construction cleaning",
    ],
  },
} as const;

export const supplyManagement = {
  heading: "Complete Facility Supply Management",
  subheading: "One Partner. One Point of Contact.",
  paragraphs: [
    "Clear Path provides the professional cleaning equipment and products necessary to maintain your property.",
    "For additional convenience, our optional supply management service includes purchasing, monitoring and replenishing essential facility products:",
  ],
  items: [
    "Toilet paper",
    "Paper towels",
    "Hand soap",
    "Hand sanitizer",
    "Trash liners",
    "Restroom deodorizing products",
    "Other approved facility consumables",
  ],
  closing: [
    "Our supply management program is designed to reduce administrative responsibilities, simplify purchasing and help maintain adequate inventory.",
    "Facility consumables are billed separately or incorporated into a customized service agreement.",
  ],
} as const;

export const standard = {
  heading: "The Clear Path Standard",
  subheading: "Accountability in Every Detail.",
  intro: "Our approach to professional cleaning is built around six core commitments:",
  commitments: [
    {
      icon: "clipboard",
      title: "Personalized Cleaning Plans",
      body: "Services customized to your property’s needs, size and operating schedule.",
    },
    {
      icon: "guarantee",
      title: "Quality Assurance",
      body: "Scheduled inspections and documented cleaning procedures.",
    },
    {
      icon: "building",
      title: "Proactive Communication",
      body: "Timely reporting of service concerns and visible facility maintenance issues.",
    },
    {
      icon: "vetted",
      title: "Dedicated Client Support",
      body: "A designated point of contact to assist with your service requirements.",
    },
    {
      icon: "calendar",
      title: "Flexible Scheduling",
      body: "Convenient daytime, evening and weekend cleaning options.",
    },
    {
      icon: "license",
      title: "Transparent Service Agreements",
      body: "Clearly defined services, pricing and responsibilities.",
    },
  ] satisfies { icon: IconName; title: string; body: string }[],
} as const;

export const residential = {
  heading: "Residential Cleaning",
  subheading: "Experience the comfort of a professionally maintained home.",
  paragraphs: [
    "Our residential services include standard cleaning, deep cleaning, recurring housekeeping, apartment cleaning and move-in or move-out cleaning.",
    "We customize our services to accommodate your household’s unique preferences and cleaning requirements.",
  ],
  services: [
    "Standard cleaning",
    "Deep cleaning",
    "Recurring housekeeping",
    "Apartment cleaning",
    "Move-in or move-out cleaning",
  ],
} as const;

export const processSteps = [
  { number: "01", name: "Request an Estimate", body: "Tell us about your property and cleaning needs." },
  {
    number: "02",
    name: "Property Assessment",
    body: "We evaluate your space, service requirements and preferred schedule.",
  },
  {
    number: "03",
    name: "Customized Service Proposal",
    body: "Receive a personalized cleaning plan with clearly defined services and pricing.",
  },
  {
    number: "04",
    name: "Service Begins",
    body: "Our team begins providing services according to your approved agreement.",
  },
  {
    number: "05",
    name: "Ongoing Quality Assurance",
    body: "We monitor service quality and communicate with you to maintain consistent results.",
  },
] as const;

export const estimate = {
  heading: "Request a Complimentary Estimate",
  cta: "Request a Complimentary Estimate",
  shortCta: "Request an Estimate",
  paragraphs: [
    "Every property is unique.",
    "Our pricing is determined by property size, cleaning frequency, service requirements and facility conditions.",
    "Contact us today to receive a customized, no-obligation service proposal.",
  ],
} as const;

export const careers = {
  heading: "Careers",
  subheading: "Build Your Future With Clear Path",
  paragraphs: [
    "We welcome applications from dependable, motivated and detail-oriented individuals who are committed to professionalism and quality service.",
    "Explore employment opportunities and submit an online application to join our growing team.",
  ],
  cta: "Apply Now",
} as const;

export const contact = {
  heading: "Contact Us",
  lede: "Discover a higher standard of cleaning and facility care.",
} as const;
