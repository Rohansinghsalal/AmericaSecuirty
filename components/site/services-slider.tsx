"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Service = {
  title: string
  desc: string
  img: string
}

const items: Service[] = [
  {
    title: "Unarmed Security",
    desc: "Professional presence to deter threats and maintain order.",
    img: "/unarmed-security.jpg",
  },
  {
    title: "Armed Security",
    desc: "Highly trained officers for elevated-risk environments.",
    img: "/armed-security.jpg",
  },
  {
    title: "Mobile Patrol",
    desc: "Vehicle patrols for broad coverage and rapid response.",
    img: "/mobile-patrol.jpg",
  },
  {
    title: "Event Security",
    desc: "Crowd management, access control, and VIP protection.",
    img: "/event-security.jpg",
  },
]

export function ServicesSlider() {
  const [index, setIndex] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener?.("change", update)
    return () => mq.removeEventListener?.("change", update)
  }, [])

  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 4500)
    return () => clearInterval(id)
  }, [reduced])

  const current = items[index]

  return (
    <div id="services" className="relative">
      <div className="absolute inset-0 -z-10">
        <img src="/cityscape-security.jpg" alt="" aria-hidden className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" aria-hidden />
      </div>

      <div className="container mx-auto px-4 py-14 md:py-20">
        <div className="max-w-4xl">
          <p className="text-primary-foreground/80">Explore Our Services</p>
          <h3 className="text-2xl md:text-4xl font-bold text-primary-foreground mt-1">{current.title}</h3>
          <p className="text-primary-foreground/80 mt-3 max-w-2xl">{current.desc}</p>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6 items-start">
          <Card className="overflow-hidden">
            <img
              src={current.img || "/placeholder.svg"}
              alt={current.title}
              className="h-56 w-full object-cover sm:h-64"
              loading="lazy"
            />
          </Card>

          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Show ${items[i].title}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-3 w-10 rounded-full transition-all md:h-2.5 md:w-8 ${
                    i === index ? "bg-accent" : "bg-primary/40"
                  }`}
                />
              ))}
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What You Get</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                - Trained, vetted officers
                <br />- Real-time dispatch support
                <br />- Incident reporting and documentation
                <br />- Tailored post orders and site procedures
              </CardContent>
            </Card>
            <Button size="lg" className="bg-accent text-accent-foreground hover:opacity-90 w-fit" asChild>
              <a href="#quote">Request Service</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
