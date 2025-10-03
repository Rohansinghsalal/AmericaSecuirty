import Link from "next/link"
import { industries } from "@/lib/site-data"

const groups: Record<string, string[]> = {
  Commercial: [
    "commercial-security-services",
    "financial-bank-security-services",
    "high-rise-building-security",
    "reception-lobby-desk-security",
    "restaurant-security",
    "shopping-center-security",
    "spa-facilities-security",
    "telecom-facilities-security",
  ],
  Industrial: [
    "construction-site-security-services",
    "docks-marina-security",
    "manufacturing-security",
    "parking-lot-security",
    "research-facilities-security",
    "solar-farm-security",
    "transportation-logistics-security",
    "pharma-manufacturing-security",
  ],
  Other: [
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
  Residential: [
    "apartments-condominium-security",
    "assisted-living-security",
    "gated-community-hoa-security",
    "houses-of-worship-security",
    "hotels-security-services",
    "private-home-security-services",
  ],
}

export default function IndustriesPage() {
  return (
    <main className="min-h-dvh container mx-auto px-4 py-10 md:py-16">
      <h1 className="text-3xl md:text-5xl font-bold text-balance">Industries We Serve</h1>
      <p className="mt-3 text-muted-foreground max-w-2xl">
        Explore our industry-specific capabilities across commercial, industrial, residential, and more.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-4">
        {Object.entries(groups).map(([groupName, slugs]) => (
          <div key={groupName}>
            <h2 className="text-lg font-bold text-[color:var(--brand)]">{groupName}</h2>
            <hr className="mt-1 border-[color:var(--brand)]" />
            <ul className="mt-4 space-y-3">
              {slugs.map((slug) => {
                const item = industries.find((i) => i.slug === slug)
                if (!item) return null
                return (
                  <li key={slug}>
                    <Link href={`/industries/${slug}`} className="hover:underline">
                      {item.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </main>
  )
}
