import { Facebook, Instagram, Linkedin, Star } from "lucide-react"

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Star, label: "Yelp", href: "#" },
]

export function SocialStrip() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-6 flex items-center justify-center gap-6 md:gap-10">
        {socials.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} aria-label={label} className="hover:opacity-90">
            <Icon className="size-7 md:size-8" />
          </a>
        ))}
      </div>
    </section>
  )
}
