import Link from "next/link"
import { Button } from "@/components/ui/button"

export function BlogCTA() {
  return (
    <section className="bg-primary text-primary-foreground mt-12 md:mt-16">
      <div className="container mx-auto px-4 py-12 md:py-16 text-center">
        <p className="uppercase tracking-wide text-primary-foreground/80">Check Our Latest Blogs</p>
        <h3 className="text-2xl md:text-3xl font-extrabold text-balance mt-2">
          Knowledge is Protection — Explore Our Blogs to Stay a Step Ahead
        </h3>
        <Button asChild className="mt-6 bg-accent text-accent-foreground hover:opacity-90">
          <Link href="#blog">Visit Blog</Link>
        </Button>
      </div>
    </section>
  )
}
