// "use client"

// import Link from "next/link"
// import { useEffect, useMemo, useRef, useState } from "react"
// import { Button } from "@/components/ui/button"
// import { services } from "@/lib/site-data"

// type Slide = {
//   src: string
//   title: string
//   summary: string
//   poster?: string
// }

// export function Hero() {
//   // Build slides from service videos only
//   const slides: Slide[] = useMemo(
//     () =>
//       services
//         .filter((s) => Boolean(s.heroVideo))
//         .slice(0, 5)
//         .map((s) => ({
//           src: s.heroVideo as string,
//           title: s.title,
//           summary: s.summary,
//           poster: s.poster,
//         })),
//     [],
//   )

//   const [index, setIndex] = useState(0)
//   const [isTransitioning, setIsTransitioning] = useState(false)
//   const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

//   const prefersReducedMotion =
//     typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

//   useEffect(() => {
//     if (prefersReducedMotion) return
//     const id = setInterval(() => {
//       setIsTransitioning(true)
//       setTimeout(() => {
//         setIndex((i) => (i + 1) % slides.length)
//         setIsTransitioning(false)
//       }, 500)
//     }, 7000)
//     return () => clearInterval(id)
//   }, [prefersReducedMotion, slides.length])

//   useEffect(() => {
//     videoRefs.current.forEach((vid, i) => {
//       if (!vid) return
//       if (i === index) {
//         const p = vid.play()
//         if (p && typeof p.catch === "function") p.catch(() => {})
//       } else {
//         try {
//           vid.pause()
//           vid.currentTime = 0
//         } catch {}
//       }
//     })
//   }, [index])

//   return (
//     <section className="relative w-full min-h-[100svh] overflow-hidden" aria-label="Security Solutions Hero">
//       <div className="absolute inset-0">
//         {slides.map((s, i) => {
//           const active = i === index
//           return (
//             <video
//               key={i}
//               ref={(el) => (videoRefs.current[i] = el)}
//               className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
//                 active ? "opacity-100 scale-100" : "opacity-0 scale-105"
//               }`}
//               src={s.src}
//               poster={s.poster || "/images/reference-homepage.jpg"}
//               muted
//               loop
//               playsInline
//               aria-hidden={!active}
//             />
//           )
//         })}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" aria-hidden />
//       </div>

//       <div className="relative h-full container mx-auto px-4 flex items-end pb-10 md:pb-16">
//         <div className="max-w-3xl">
//           <h1
//             className={`text-balance text-3xl md:text-6xl font-extrabold leading-tight text-white 
//             ${isTransitioning ? "opacity-90" : "opacity-100"} 
//             animate-in fade-in-50 slide-in-from-bottom-4 duration-500`}
//           >
//             SECURITY SOLUTIONS
//             <br />
//             {"THAT "}
//             <span className="text-accent">WORK</span>
//             <span className="text-white">S</span>
//           </h1>

//           <div key={index} className="mt-3 animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
//             <p className="text-white font-semibold text-lg md:text-xl" aria-live="polite">
//               {slides[index]?.title}
//             </p>
//             <p className="mt-1 text-white/90 max-w-2xl" aria-live="polite">
//               {slides[index]?.summary}
//             </p>
//           </div>

//           <div className="mt-6 flex items-center gap-3 animate-in fade-in-50 slide-in-from-bottom-2 duration-500 delay-200">
//             <Button size="lg" asChild className="bg-accent text-accent-foreground hover:opacity-90">
//               <Link href="/contact#quote">Get a Quote</Link>
//             </Button>
//             <Button size="lg" variant="secondary" asChild>
//               <Link href="/services">Explore Services</Link>
//             </Button>
//           </div>

//           <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Hero slides">
//             {slides.map((_, i) => (
//               <button
//                 key={i}
//                 role="tab"
//                 aria-selected={i === index}
//                 aria-label={`Show slide ${i + 1}`}
//                 onClick={() => setIndex(i)}
//                 className={`h-2.5 w-8 rounded-full transition-all ${
//                   i === index ? "bg-accent" : "bg-white/40 hover:bg-white/60"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


// "use client"

// import Link from "next/link"
// import { useEffect, useMemo, useRef, useState } from "react"
// import { Button } from "@/components/ui/button"
// import { services } from "@/lib/site-data"

// type Slide = {
//   src: string
//   title: string
//   summary: string
//   poster?: string
// }

// export function Hero() {
//   // Build slides from service videos only
//   const slides: Slide[] = useMemo(
//     () =>
//       services
//         .filter((s) => Boolean(s.heroVideo))
//         .slice(0, 5)
//         .map((s) => ({
//           src: s.heroVideo as string,
//           title: s.title,
//           summary: s.summary,
//           poster: s.poster,
//         })),
//     [],
//   )

//   const [index, setIndex] = useState(0)
//   const [isTransitioning, setIsTransitioning] = useState(false)
//   const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

//   const prefersReducedMotion =
//     typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

//   useEffect(() => {
//     if (prefersReducedMotion) return
//     const id = setInterval(() => {
//       setIsTransitioning(true)
//       setTimeout(() => {
//         setIndex((i) => (i + 1) % slides.length)
//         setIsTransitioning(false)
//       }, 600)
//     }, 7000)
//     return () => clearInterval(id)
//   }, [prefersReducedMotion, slides.length])

//   useEffect(() => {
//     videoRefs.current.forEach((vid, i) => {
//       if (!vid) return
//       if (i === index) {
//         const p = vid.play()
//         if (p && typeof p.catch === "function") p.catch(() => {})
//       } else {
//         try {
//           vid.pause()
//           vid.currentTime = 0
//         } catch {}
//       }
//     })
//   }, [index])

//   return (
//     <section className="relative w-full min-h-[100svh] overflow-hidden" aria-label="Security Solutions Hero">
//       <div className="absolute inset-0">
//         {slides.map((s, i) => {
//           const active = i === index
//           return (
//             <video
//               key={i}
//               ref={(el) => (videoRefs.current[i] = el)}
//               className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
//                 active ? "opacity-100 scale-100" : "opacity-0 scale-105"
//               }`}
//               src={s.src}
//               poster={s.poster || "/images/reference-homepage.jpg"}
//               muted
//               loop
//               playsInline
//               aria-hidden={!active}
//             />
//           )
//         })}
//         <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" aria-hidden />
//       </div>

//       <div className="relative h-full min-h-[100svh] container mx-auto px-4 flex items-center justify-center">
//         <div className="max-w-4xl text-center">
//           <h1
//             className={`text-balance text-4xl md:text-7xl font-extrabold leading-tight text-white mb-8 transition-all duration-500 ${
//               isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
//             }`}
//           >
//             SECURITY SOLUTIONS
//             <br />
//             {"THAT "}
//             <span className="text-accent">WORK</span>
//             <span className="text-white">S</span>
//           </h1>

//           <div
//             key={index}
//             className={`transition-all duration-500 ${
//               isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
//             }`}
//           >
//             <p className="text-white font-bold text-2xl md:text-3xl mb-4" aria-live="polite">
//               {slides[index]?.title}
//             </p>
//             <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed" aria-live="polite">
//               {slides[index]?.summary}
//             </p>
//           </div>

//           <div
//             className={`mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-500 delay-100 ${
//               isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
//             }`}
//           >
//             <Button size="lg" asChild className="bg-accent text-accent-foreground hover:opacity-90 w-full sm:w-auto">
//               <Link href="/contact#quote">Get a Quote</Link>
//             </Button>
//             <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
//               <Link href="/services">Explore Services</Link>
//             </Button>
//           </div>

//           <div
//             className={`mt-8 flex items-center justify-center gap-2 transition-all duration-500 delay-150 ${
//               isTransitioning ? "opacity-0" : "opacity-100"
//             }`}
//             role="tablist"
//             aria-label="Hero slides"
//           >
//             {slides.map((_, i) => (
//               <button
//                 key={i}
//                 role="tab"
//                 aria-selected={i === index}
//                 aria-label={`Show slide ${i + 1}`}
//                 onClick={() => {
//                   setIsTransitioning(true)
//                   setTimeout(() => {
//                     setIndex(i)
//                     setIsTransitioning(false)
//                   }, 400)
//                 }}
//                 className={`h-2.5 w-10 rounded-full transition-all duration-300 ${
//                   i === index ? "bg-accent w-12" : "bg-white/40 hover:bg-white/60"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

type Slide = {
  src: string
  title: string
  summary: string
}

export function Hero() {
  // Define slides with images from public folder
  const slides: Slide[] = [
    {
      src: "/armed-security.jpg",
      title: "Professional Security Guard Services",
      summary: "Trained and certified guards providing comprehensive protection for your property and assets.",
    },
    {
      src: "/mobile-patrol.jpg",
      title: "Mobile Patrol Services",
      summary: "24/7 mobile patrols ensuring constant surveillance and rapid response to security concerns.",
    },
    {
      src: "/event-security.jpg",
      title: "Event Security Solutions",
      summary: "Expert crowd management and security for events of all sizes, ensuring safe experiences.",
    },
    {
      src: "/night-partol.jpg",
      title: "Construction Site Security",
      summary: "Protecting your construction sites, equipment, and materials around the clock.",
    },
    {
      src: "/images/corporate-security.jpg",
      title: "Corporate Security Services",
      summary: "Comprehensive security solutions tailored for corporate offices and business facilities.",
    },
  ]

  const [index, setIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const prefersReducedMotion =
    typeof window !== "undefined" && 
    window.matchMedia && 
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
    if (prefersReducedMotion) return
    const id = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setIndex((i) => (i + 1) % slides.length)
        setIsTransitioning(false)
      }, 500)
    }, 7000)
    return () => clearInterval(id)
  }, [prefersReducedMotion, slides.length])

  return (
    <section className="relative w-full min-h-[100svh] overflow-hidden" aria-label="Security Solutions Hero">
      <div className="absolute inset-0">
        {slides.map((s, i) => {
          const active = i === index
          return (
            <div
              key={i}
              className={`absolute inset-0 h-full w-full transition-all duration-500 ease-out ${
                active ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
              aria-hidden={!active}
            >
              <img
                src={s.src}
                alt={s.title}
                className="h-full w-full object-cover"
              />
            </div>
          )
        })}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" aria-hidden />
      </div>

      <div className="relative h-full min-h-[100svh] container mx-auto px-4 flex items-end pb-10 md:pb-16">
        <div className="max-w-3xl">
          <h1
            className={`text-balance text-3xl md:text-6xl font-extrabold leading-tight text-white 
            ${isTransitioning ? "opacity-90" : "opacity-100"} 
            animate-in fade-in-50 slide-in-from-bottom-4 duration-500`}
          >
            SECURITY SOLUTIONS
            <br />
            {"THAT "}
            <span className="text-accent">WORK</span>
            <span className="text-white">S</span>
          </h1>

          <div key={index} className="mt-3 animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <p className="text-white font-semibold text-lg md:text-xl" aria-live="polite">
              {slides[index]?.title}
            </p>
            <p className="mt-1 text-white/90 max-w-2xl" aria-live="polite">
              {slides[index]?.summary}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3 animate-in fade-in-50 slide-in-from-bottom-2 duration-500 delay-200">
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:opacity-90">
              <Link href="/contact#quote">Get a Quote</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {slides.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 w-8 rounded-full transition-all ${
                  i === index ? "bg-accent" : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}