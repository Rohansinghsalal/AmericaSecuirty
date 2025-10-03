export default function ContactPage() {
  return (
    <main className="min-h-dvh container mx-auto px-4 py-10 md:py-16">
      <h1 className="text-3xl md:text-5xl font-bold text-balance">Contact Us</h1>
      <p className="mt-3 text-muted-foreground max-w-2xl">
        14401 Chandler St, Van Nuys CA 91401 • (818) 990-9793 • info@americanguardsecurity.com
      </p>

      <section id="quote" className="mt-10 max-w-2xl">
        <h2 className="text-xl font-semibold">Get a Quote</h2>
        <form className="mt-4 grid gap-4">
          <input className="border rounded-md px-3 py-2" placeholder="Name" aria-label="Name" />
          <input className="border rounded-md px-3 py-2" placeholder="Email" type="email" aria-label="Email" />
          <input className="border rounded-md px-3 py-2" placeholder="Phone" type="tel" aria-label="Phone" />
          <textarea
            className="border rounded-md px-3 py-2 min-h-28"
            placeholder="Tell us about your site"
            aria-label="Message"
          />
          <button
            className="bg-accent text-accent-foreground px-4 py-2 rounded-md hover:opacity-90 w-fit"
            type="submit"
          >
            Submit
          </button>
        </form>
      </section>
    </main>
  )
}
