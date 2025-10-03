const areasLeft = [
  "Los Angeles County",
  "San Bernardino",
  "Orange County",
  "Sacramento",
  "Riverside County",
  "San Fernando Valley",
]
const areasRight = ["Bakersfield", "Ventura County", "San Diego County", "City of Industry", "Long Beach", "Anaheim"]

function AreaList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((a) => (
        <li key={a}>
          <span className="inline-flex items-center gap-2 border rounded-full px-3 py-1.5 text-sm bg-secondary">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            {a}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function ServiceAreas() {
  return (
    <div id="areas">
      <h3 className="text-2xl md:text-3xl font-bold">Service Areas Across California</h3>
      <p className="text-muted-foreground mt-2 max-w-2xl">
        We provide coverage across California with scalable teams and 24/7 dispatch.
      </p>
      <div className="mt-6 grid md:grid-cols-[1.2fr,1fr] gap-6 items-start">
        <div className="rounded-md border bg-card p-6">
          <h4 className="font-semibold">Coverage Overview</h4>
          <p className="text-sm text-muted-foreground mt-2">
            Dedicated patrols and site-specific post orders for consistent standards, rapid escalation, and transparent
            reporting.
          </p>
          <img
            src="/california-map.jpg"
            alt="California coverage illustration"
            className="w-full mt-4 rounded-md border"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <AreaList items={areasLeft} />
          <AreaList items={areasRight} />
        </div>
      </div>
    </div>
  )
}
