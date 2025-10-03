export default function AreasPage() {
  const areas = [
    "Los Angeles County",
    "San Bernardino",
    "Orange County",
    "Sacramento",
    "Riverside County",
    "San Fernando Valley",
    "Ventura County",
    "San Diego County",
    "Long Beach",
    "Palmdale / Lancaster",
    "Bakersfield",
    "City of LA",
    "Anaheim",
    "Fresno County",
  ]
  return (
    <main className="min-h-dvh container mx-auto px-4 py-10 md:py-16">
      <h1 className="text-3xl md:text-5xl font-bold text-balance">Service Areas Across California</h1>
      <p className="mt-3 text-muted-foreground max-w-2xl">
        We provide coverage across California with responsive dispatch and local presence.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => (
          <div key={a} className="rounded-lg border p-4">
            {a}
          </div>
        ))}
      </div>
    </main>
  )
}
