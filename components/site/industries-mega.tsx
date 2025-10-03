import Link from "next/link"
import { industryCategories, getIndustryTitle } from "@/lib/site-data"

export default function IndustriesMega() {
  return (
    <div className="grid grid-cols-1 gap-8 p-6 sm:grid-cols-2 lg:grid-cols-4">
      {industryCategories.map((cat) => (
        <div key={cat.slug}>
          <h3 className="mb-2 border-b-2 border-(--color-accent) pb-1 font-sans text-sm font-semibold uppercase text-(--color-foreground)">
            {cat.title}
          </h3>
          <ul className="space-y-1">
            {cat.serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  className="text-(--color-link) underline-offset-4 hover:underline"
                  href={`/industries/${cat.slug}/${slug}`}
                >
                  {getIndustryTitle(slug)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
