import Link from "next/link"

const columns = [
  {
    title: "Industries",
    links: [
      "Apartment Security",
      "Commercial Security",
      "Warehouse Security",
      "Financial Services",
      "Educational Services",
      "Healthcare Facilities",
    ],
  },
  {
    title: "Company",
    links: ["About Us", "Our Team", "Request a Quote", "Contact Us", "Join Our Team", "Resources"],
  },
  {
    title: "Services",
    links: [
      "Unarmed Security Guards",
      "Armed Security Services",
      "Mobile Patrol Security",
      "Fire Watch Security",
      "Event Security",
      "Protection Services",
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-12 border-t">
      <div className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded bg-primary" aria-hidden />
              <span className="font-semibold">AmericanGuard Security</span>
            </div>
            <address className="not-italic text-sm text-muted-foreground mt-3">
              14401 Chandler St, Van Nuys, CA 91401
              <br />
              (818) 990-9793
              <br />
              info@americanguardsecurity.com
            </address>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold">{col.title}</h4>
              <ul className="mt-3 grid gap-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t pt-6 flex items-center justify-between text-sm text-muted-foreground flex-col md:flex-row gap-3">
          <p>© {new Date().getFullYear()} AmericanGuard Security. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
