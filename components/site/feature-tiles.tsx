import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    title: "Years of Experience",
    desc: "Decades safeguarding facilities and events with reliable teams.",
    img: "/security-team-experience.jpg",
  },
  {
    title: "State Licensed by BSIS",
    desc: "All guards are BSIS certified with rigorous training.",
    img: "/security-cameras.png",
  },
  {
    title: "Licensed, Insured & Bonded",
    desc: "Comprehensive protection for incidents and liability.",
    img: "/security-vehicle.jpg",
  },
  {
    title: "24/7 Security & Dispatch",
    desc: "Real-time guard oversight and always-on dispatch.",
    img: "/night-patrol.jpg",
  },
]

export function FeatureTiles() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {features.map((f) => (
        <Card key={f.title} className="overflow-hidden">
          <img
            src={f.img || "/placeholder.svg?height=160&width=320&query=security%20feature"}
            alt={f.title}
            className="h-40 w-full object-cover md:h-44"
            loading="lazy"
          />
          <CardHeader>
            <CardTitle className="text-lg">{f.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
