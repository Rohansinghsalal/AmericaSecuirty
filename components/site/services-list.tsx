// import Link from "next/link"
// import { services } from "@/lib/site-data"

// const labels: Record<string, string> = {
//   commercial: "Commercial",
//   industrial: "Industrial",
//   other: "Other",
//   residential: "Residential",
// }

// export function ServicesList({ withCategoryHeadings = true }: { withCategoryHeadings?: boolean }) {
//   const grouped = services.reduce<Record<string, typeof services>>((acc, s) => {
//     acc[s.category] = acc[s.category] || []
//     acc[s.category].push(s)
//     return acc
//   }, {})

//   return (
//     <div className="grid gap-8 md:grid-cols-2">
//       {Object.entries(grouped).map(([cat, list]) => (
//         <div key={cat}>
//           {withCategoryHeadings && (
//             <h3 className="mb-3 border-b border-(--color-border) pb-1 font-sans text-lg font-semibold uppercase tracking-wide text-(--color-foreground)">
//               {labels[cat] || cat}
//             </h3>
//           )}
//           <ul className="space-y-2">
//             {list.map((s) => (
//               <li key={s.slug}>
//                 <Link className="text-(--color-link) underline-offset-4 hover:underline" href={`/services/${s.slug}`}>
//                   {s.title}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}
//     </div>
//   )
// }

"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import IndustriesMega from "@/components/site/industries-mega"

const MenuItem = ({ label, href }: { label: string; href: string }) => (
  <Link href={href} className="px-3 py-2 rounded-md hover:bg-secondary transition-colors">
    {label}
  </Link>
)

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    const original = document.body.style.overflow
    if (menuOpen) document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75 border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="American Guard Security">
          <span className="h-8 w-8 rounded bg-primary" aria-hidden />
          <span className="font-semibold">AmericanGuard Security</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          <div className="relative group">
            <button className="px-3 py-2 rounded-md hover:bg-secondary flex items-center gap-1">
              Services <ChevronDown className="size-4" aria-hidden />
            </button>
            <div className="absolute left-0 mt-2 hidden group-hover:block bg-background border rounded-md shadow-md min-w-56 p-2">
              <div className="grid grid-cols-1">
                <MenuItem label="Unarmed Security" href="/services#unarmed" />
                <MenuItem label="Armed Security" href="/services#armed" />
                <MenuItem label="Mobile Patrol" href="/services#mobile-patrol" />
                <MenuItem label="Event Security" href="/services#event" />
              </div>
            </div>
          </div>

          <div className="relative group">
            <button
              className="px-3 py-2 rounded-md hover:bg-secondary flex items-center gap-1"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Industries <ChevronDown className="size-4" aria-hidden />
            </button>
            <div
              className="absolute left-0 mt-2 hidden group-hover:block focus-within:block bg-background border rounded-md shadow-xl w-[90vw] max-w-5xl"
              role="menu"
              aria-label="Industries"
            >
              <IndustriesMega />
            </div>
          </div>

          <MenuItem label="Areas We Serve" href="/areas" />
          <MenuItem label="Company" href="/company" />
          <MenuItem label="Contact Us" href="/contact" />
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/contact#quote">Get a Quote</Link>
          </Button>
          <Button className="bg-accent text-accent-foreground hover:opacity-90" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center rounded-md border px-3 py-2"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
            <path strokeWidth="2" d={menuOpen ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-50 lg:hidden transition ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          id="mobile-menu"
          ref={panelRef}
          className={`absolute right-0 top-0 h-full w-[85vw] max-w-sm bg-background border-l shadow-lg
            transition-transform duration-200 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="p-5 flex items-center justify-between border-b">
            <span className="font-semibold">Menu</span>
            <button className="rounded-md border px-3 py-2" onClick={() => setMenuOpen(false)}>
              <span className="sr-only">Close menu</span>✕
            </button>
          </div>
          <nav className="p-4 grid gap-2" aria-label="Mobile">
            <a href="/services" className="px-3 py-2 rounded-md hover:bg-secondary">
              Services
            </a>
            <a href="/industries" className="px-3 py-2 rounded-md hover:bg-secondary">
              Industries
            </a>
            <a href="/areas" className="px-3 py-2 rounded-md hover:bg-secondary">
              Areas We Serve
            </a>
            <a href="/company" className="px-3 py-2 rounded-md hover:bg-secondary">
              Company
            </a>
            <a href="/contact" className="px-3 py-2 rounded-md hover:bg-secondary">
              Contact Us
            </a>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href="/contact#quote" className="text-center rounded-md border px-3 py-2">
                Get a Quote
              </a>
              <a href="/contact" className="text-center rounded-md bg-accent text-accent-foreground px-3 py-2">
                Contact
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
