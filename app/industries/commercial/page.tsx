import Link from "next/link"
import { industryCategories, getIndustryTitle } from "@/lib/site-data"

export default function CommercialIndex() {
  const cat = industryCategories.find((c) => c.slug === "commercial")!
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-pretty text-4xl md:text-5xl font-bold">Commercial</h1>
      <p className="mt-2 text-[color:var(--text-muted)] max-w-2xl">
        Explore our commercial security capabilities and best practices.
      </p>
      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cat.serviceSlugs.map((slug) => (
          <li key={slug} className="rounded-lg border p-4 hover:shadow-sm transition">
            <Link href={`/industries/commercial/${slug}`} className="font-semibold hover:underline">
              {getIndustryTitle(slug)}
            </Link>
            <p className="mt-1 text-sm text-[color:var(--text-muted)]">Learn how we secure these sites.</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
