export type Service = {
  slug: string
  title: string
  summary: string
  heroVideo?: string
  poster?: string
}

export type Industry = {
  slug: string
  title: string
  summary: string
}

export const services: Service[] = [
  {
    slug: "unarmed-security-guard",
    title: "Unarmed Security Guard",
    summary: "Professional on-site guards for deterrence, access control, and incident reporting.",
    heroVideo: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster: "/unarmed-security-guard-patrol.jpg",
  },
  {
    slug: "construction-site-security",
    title: "Construction Site Security",
    summary: "Protect materials, equipment, and perimeter with day/night patrols and logging.",
    heroVideo: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    poster: "/construction-site-security-night-patrol.jpg",
  },
  {
    slug: "warehouse-security-services",
    title: "Warehouse Security Services",
    summary: "Loss prevention, dock control, and CCTV coordination for distribution facilities.",
    heroVideo: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    poster: "/warehouse-security-cctv-guards.jpg",
  },
  {
    slug: "mobile-patrol-security",
    title: "Mobile Patrol Security",
    summary: "Marked vehicle patrols with randomized routes and digital incident reports.",
    heroVideo: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster: "/mobile-patrol-security-vehicle-lights.jpg",
  },
  {
    slug: "virtual-guard-live-monitoring",
    title: "Virtual Guard & Live Monitoring",
    summary: "Remote monitoring, AI-assisted alerts, and voice-down deterrence.",
    heroVideo: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",
    poster: "/security-operations-center-monitors.jpg",
  },
  {
    slug: "visitor-and-concierge-management",
    title: "Visitor & Concierge Management",
    summary: "Front-desk badge control and concierge-level guest experiences.",
  },
  {
    slug: "private-security-services",
    title: "Private Security Services",
    summary: "Tailored protection plans for individuals, estates, and events.",
  },
  {
    slug: "residential-services",
    title: "Residential Services",
    summary: "Neighborhood patrols, gatehouse control, and amenity oversight.",
  },
  {
    slug: "firewatch-guards",
    title: "Firewatch Guards",
    summary: "Continuous rounds, hazard checks, and code-compliant reporting.",
  },
  {
    slug: "mobile-security-camera",
    title: "Mobile Security Camera",
    summary: "Rapid-deploy towers with lights, speakers, and remote viewing.",
  },
  {
    slug: "parking-and-transportation",
    title: "Parking & Transportation",
    summary: "Garage patrols, ticketing support, and safe pedestrian flow.",
  },
  {
    slug: "customized-security-proposal",
    title: "Customized Security Proposal",
    summary: "Consultation-driven plans and transparent quotes for your site.",
  },
]

// Industry categories from your reference (grouped but flattened into list pages)
export const industries: Industry[] = [
  // Commercial
  {
    slug: "commercial-security-services",
    title: "Commercial Security Services",
    summary: "Lobby desk control, access, and incident response for commercial sites.",
  },
  {
    slug: "financial-bank-security-services",
    title: "Financial Bank Security Services",
    summary: "Banking branch and vault-adjacent protection with trained officers.",
  },
  {
    slug: "high-rise-building-security",
    title: "High Rise Building Security",
    summary: "High-elevation operations, visitor vetting, and elevator oversight.",
  },
  {
    slug: "reception-lobby-desk-security",
    title: "Reception & Lobby Desk Security",
    summary: "Greeter security, guest badging, and deliveries management.",
  },
  {
    slug: "restaurant-security",
    title: "Restaurant Security",
    summary: "Dining room presence, incident de-escalation, closing escorts.",
  },
  {
    slug: "shopping-center-security",
    title: "Shopping Center Security",
    summary: "Foot and vehicle patrols, loss prevention support, and CCTV.",
  },
  {
    slug: "spa-facilities-security",
    title: "SPA Facilities Security",
    summary: "Guest experience with discreet, professional protection.",
  },
  {
    slug: "telecom-facilities-security",
    title: "Telecom Facilities Security",
    summary: "Critical infrastructure, MOP coordination, and access logs.",
  },

  // Industrial
  {
    slug: "construction-site-security-services",
    title: "Construction Site Security Services",
    summary: "Perimeter control and materials/equipment protection.",
  },
  {
    slug: "docks-marina-security",
    title: "Docks and Marina Security",
    summary: "Waterfront patrols, access verification, and emergency support.",
  },
  {
    slug: "manufacturing-security",
    title: "Manufacturing Security",
    summary: "Workforce safety, process area controls, and visitor screening.",
  },
  {
    slug: "parking-lot-security",
    title: "Parking Lot Security",
    summary: "Lot patrols, escort services, and incident logging.",
  },
  {
    slug: "research-facilities-security",
    title: "Research Facilities Security",
    summary: "Sensitive lab access and compliance-driven procedures.",
  },
  {
    slug: "solar-farm-security",
    title: "Solar Farm Security",
    summary: "Remote arrays, fence checks, and mobile response.",
  },
  {
    slug: "transportation-logistics-security",
    title: "Transportation, Logistics Security",
    summary: "Yard checks, gatehouse control, and chain-of-custody.",
  },
  {
    slug: "pharma-manufacturing-security",
    title: "Pharmaceutical Manufacturing Security",
    summary: "GMP-aware protocols and controlled access.",
  },

  // Other
  {
    slug: "auto-dealership-security",
    title: "Auto Dealership Security",
    summary: "Inventory patrols, perimeter checks, and after-hours response.",
  },
  {
    slug: "cemetery-security-services",
    title: "Cemetery Security Services",
    summary: "Sensitive site patrols and respectful visitor guidance.",
  },
  {
    slug: "cultural-properties-security",
    title: "Cultural Properties Security",
    summary: "Museum/gallery protection and collections safety.",
  },
  {
    slug: "entertainment-security-services",
    title: "Entertainment Security Services",
    summary: "Venue access, backstage control, and crowd safety.",
  },
  {
    slug: "events-security-services",
    title: "Events Security Services",
    summary: "Ticketing support, bag checks, and queue management.",
  },
  {
    slug: "public-spaces-security",
    title: "Public Spaces Security",
    summary: "Parks, plazas, and civic facilities patrols.",
  },
  {
    slug: "tournament-sport-event-security",
    title: "Tournament & Sport Event Security",
    summary: "Athlete, staff, and spectator safety operations.",
  },
  {
    slug: "utility-agency-security",
    title: "Utility Agency Security",
    summary: "Power, water, and gas facility protection.",
  },
  { slug: "warehouse-security", title: "Warehouse Security", summary: "Dock, yard, and inventory safety procedures." },

  // Residential
  {
    slug: "apartments-condominium-security",
    title: "Apartments and Condominium Security",
    summary: "Amenity, garage, and lobby security for multifamily.",
  },
  {
    slug: "assisted-living-security",
    title: "Assisted Living Security",
    summary: "Resident safety with compassionate protocols.",
  },
  {
    slug: "gated-community-hoa-security",
    title: "Gated Community & HOA Security",
    summary: "Gatehouse control and neighborhood patrols.",
  },
  {
    slug: "houses-of-worship-security",
    title: "Houses of Worship Security",
    summary: "Service time presence and facility oversight.",
  },
  {
    slug: "hotels-security-services",
    title: "Hotels Security Services",
    summary: "Guest-centric security and incident response.",
  },
  {
    slug: "private-home-security-services",
    title: "Private Home Security Services",
    summary: "Estate patrols and residential protection.",
  },
]

export type IndustryCategory = {
  slug: "commercial" | "industrial" | "other" | "residential"
  title: string
  serviceSlugs: string[]
}

export const industryCategories: IndustryCategory[] = [
  {
    slug: "commercial",
    title: "Commercial",
    serviceSlugs: [
      "commercial-security-services",
      "financial-bank-security-services",
      "high-rise-building-security",
      "reception-lobby-desk-security",
      "restaurant-security",
      "shopping-center-security",
      "spa-facilities-security",
      "telecom-facilities-security",
    ],
  },
  {
    slug: "industrial",
    title: "Industrial",
    serviceSlugs: [
      "construction-site-security-services",
      "docks-marina-security",
      "manufacturing-security",
      "parking-lot-security",
      "research-facilities-security",
      "solar-farm-security",
      "transportation-logistics-security",
      "pharma-manufacturing-security",
    ],
  },
  {
    slug: "other",
    title: "Other",
    serviceSlugs: [
      "auto-dealership-security",
      "cemetery-security-services",
      "cultural-properties-security",
      "entertainment-security-services",
      "events-security-services",
      "public-spaces-security",
      "tournament-sport-event-security",
      "utility-agency-security",
      "warehouse-security",
    ],
  },
  {
    slug: "residential",
    title: "Residential",
    serviceSlugs: [
      "apartments-condominium-security",
      "assisted-living-security",
      "gated-community-hoa-security",
      "houses-of-worship-security",
      "hotels-security-services",
      "private-home-security-services",
    ],
  },
]

// Small helpers for lookups
export function getIndustryBySlug(slug: string) {
  return industries.find((i) => i.slug === slug)
}

export function getIndustryTitle(slug: string) {
  return getIndustryBySlug(slug)?.title ?? slug.replaceAll("-", " ")
}

export function getCategoryBySlug(slug: IndustryCategory["slug"]) {
  return industryCategories.find((c) => c.slug === slug)
}
