import { ServicesGrid } from "@/components/site/services-slider"

export default function ServicesPage() {
  return (
    <main className="min-h-dvh">
      <section className="container mx-auto px-4 py-10 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold text-balance">Security Services</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Tailored guard services for diverse risk profiles and environments.
        </p>

        <div className="mt-8">
          <ServicesGrid />
        </div>
      </section>
    </main>
  )
}
