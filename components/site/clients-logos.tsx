const logos = [
  { alt: "Best Buy", w: 140 },
  { alt: "Sheraton", w: 140 },
  { alt: "Loews Hotels", w: 140 },
  { alt: "CVS", w: 100 },
  { alt: "US Foods", w: 120 },
  { alt: "Costco", w: 120 },
]

export function ClientsLogos() {
  return (
    <div className="border-y py-6 md:py-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center justify-items-center gap-6">
        {logos.map((l) => (
          <img
            key={l.alt}
            src={`/placeholder-graphic.png?height=40&width=${l.w}&query=${encodeURIComponent(l.alt + " logo")}`}
            alt={`${l.alt} logo`}
            className="opacity-80 hover:opacity-100 transition-opacity"
          />
        ))}
      </div>
    </div>
  )
}
