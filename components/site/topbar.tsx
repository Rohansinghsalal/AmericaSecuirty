"use client"

export function Topbar() {
  return (
    <div className="w-full bg-secondary text-secondary-foreground text-sm">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between gap-2">
        {/* Long contact line hidden on small screens */}
        <p className="text-pretty hidden md:block">
          {"14401 Chandler St, Van Nuys CA 91401 • (818) 990-9793 • info@americanguardsecurity.com"}
        </p>

        {/* Mobile condensed actions */}
        <div className="flex md:hidden items-center gap-3">
          <a href="tel:+18189909793" className="underline hover:opacity-80">
            Call
          </a>
          <a href="/contact#quote" className="rounded-md border px-2.5 py-1.5">
            Quote
          </a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="#quote" className="underline hover:opacity-80">
            Get a Quote
          </a>
          <a href="#contact" className="underline hover:opacity-80">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  )
}
