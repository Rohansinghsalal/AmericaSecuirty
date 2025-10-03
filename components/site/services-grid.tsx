"use client"

import Link from "next/link"
import { services } from "@/lib/site-data"

export function ServicesGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {services.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="group relative overflow-hidden rounded-md border bg-card"
        >
          {s.heroVideo ? (
            <video
              className="h-40 w-full object-cover transition-opacity duration-300 group-hover:opacity-100 opacity-90"
              src={s.heroVideo}
              muted
              loop
              playsInline
              autoPlay
              poster={s.poster || "/security-service-preview.jpg"}
            />
          ) : (
            <img
              src={
                s.poster ||
                "/placeholder.svg?height=320&width=640&query=security%20service%20preview" ||
                "/placeholder.svg" ||
                "/placeholder.svg"
              }
              alt={`${s.title} preview`}
              className="h-40 w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <h3 className="text-white font-semibold text-lg">{s.title}</h3>
            <p className="mt-1 text-white/80 text-sm line-clamp-2">{s.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
