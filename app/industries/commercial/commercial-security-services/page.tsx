import Link from "next/link"
import { getIndustryBySlug } from "@/lib/site-data"

const slug = "commercial-security-services"
export default function Page() {
  const item = getIndustryBySlug(slug)!
  return (
    <main className="container mx-auto px-4 py-10">
      <nav className="text-sm text-[color:var(--text-muted)]">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/industries/commercial">Commercial</Link>{" "}
        <span aria-hidden>›</span> {item.title}
      </nav>
      <h1 className="mt-3 text-pretty text-4xl font-bold">{item.title}</h1>
      <p className="mt-2 text-[color:var(--text-muted)] max-w-2xl">{item.summary}</p>
      <section className="mt-8 grid gap-4">
        <p>
          We design deterrence, access control, and incident response around your building operations and visitor flow.
          Officers manage lobbies, patrols, logs, and coordinate with property management and CCTV.
        </p>
      </section>
    </main>
  )
}
