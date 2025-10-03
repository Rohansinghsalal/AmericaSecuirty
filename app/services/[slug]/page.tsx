import { notFound } from "next/navigation"
import { services } from "@/lib/site-data"

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) return notFound()
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-6">
        <h1 className="text-pretty text-4xl font-bold">{service.title}</h1>
        <p className="mt-2 text-[color:var(--text-muted)]">{service.summary}</p>
      </header>

      {/* Hero video if available */}
      {service.heroVideo ? (
        <div className="mb-8 overflow-hidden rounded-lg border border-[color:var(--border)]">
          <video
            className="h-auto w-full"
            src={service.heroVideo}
            poster={service.poster || "/security-service-poster.jpg"}
            controls
            muted
            playsInline
          />
        </div>
      ) : (
        <div className="mb-8 overflow-hidden rounded-lg border border-[color:var(--border)]">
          <img
            className="h-auto w-full"
            src={
              service.poster ||
              "/placeholder.svg?height=720&width=1280&query=security%20service%20poster" ||
              "/placeholder.svg"
            }
            alt={`${service.title} poster`}
          />
        </div>
      )}

      <section className="prose prose-invert max-w-none">
        <h2>Overview</h2>
        <p>
          Our {service.title.toLowerCase()} program is delivered by trained professionals following strict SOPs and
          industry best practices. Engagements are customized to your site hazards, access control requirements, and
          reporting needs.
        </p>
        <h3>Key Capabilities</h3>
        <ul>
          <li>Professional presence and customer service aligned to your brand.</li>
          <li>Clear post orders, escalation paths, and incident documentation.</li>
          <li>Optionally integrated with CCTV, access control, and mobile patrols.</li>
        </ul>
        <h3>Get Started</h3>
        <p>
          Ready to protect your site?{" "}
          <a href="/contact" className="font-semibold text-[color:var(--brand)]">
            Request a quote
          </a>
          .
        </p>
      </section>
    </main>
  )
}
