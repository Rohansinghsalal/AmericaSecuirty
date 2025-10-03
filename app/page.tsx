import { Header } from "@/components/site/header"
import { Topbar } from "@/components/site/topbar"
import { Hero } from "@/components/site/hero"
import { FeatureTiles } from "@/components/site/feature-tiles"
import { CTABand } from "@/components/site/cta-band"
import { SocialStrip } from "@/components/site/social-strip"
import { ServicesSlider } from "@/components/site/services-slider"
import { IndustriesGrid } from "@/components/site/industries-grid"
import { BlogCTA } from "@/components/site/blog-cta"
import { ClientsLogos } from "@/components/site/clients-logos"
import { ServiceAreas } from "@/components/site/service-areas"
import { Footer } from "@/components/site/footer"

export default function HomePage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <Topbar />
      <Header />
      <Hero />
      <section className="container mx-auto px-4 py-12 md:py-16">
        <FeatureTiles />
      </section>
      <CTABand />
      <SocialStrip />
      <section className="py-12 md:py-16">
        <ServicesSlider />
      </section>
      <section className="container mx-auto px-4 py-12 md:py-16">
        <IndustriesGrid />
      </section>
      <BlogCTA />
      <section className="container mx-auto px-4 py-10">
        <ClientsLogos />
      </section>
      <section className="container mx-auto px-4 py-12 md:py-16">
        <ServiceAreas />
      </section>
      <Footer />
    </main>
  )
}
