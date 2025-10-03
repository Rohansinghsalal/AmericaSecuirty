import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTABand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl">
          <h2 className="text-balance text-2xl md:text-4xl font-bold">Security Services Nationwide</h2>
          <p className="mt-3 text-primary-foreground/85">
            Our commitment to quality service is backed by a foundation of experience. Enhance your credibility and
            operational effectiveness.
          </p>
          <Button asChild size="lg" className="mt-6 bg-accent text-accent-foreground hover:opacity-90">
            <Link href="#quote">Get a Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
