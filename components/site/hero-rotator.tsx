// "use client"

// import { useEffect, useMemo, useRef, useState } from "react"
// import Link from "next/link"
// import { heroSlides } from "@/lib/site-data"
// import { useIsMobile } from "@/hooks/use-mobile-extra"
// import { useToast } from "@/hooks/use-toast"

// const INTERVAL = 6000

// export default function HeroRotator() {
//   const [index, setIndex] = useState(0)
//   const [paused, setPaused] = useState(false)
//   const isMobile = useIsMobile(768)
//   const { toast } = useToast()
//   const reduceMotion = useMemo(
//     () => (typeof window !== "undefined" ? window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches : false),
//     [],
//   )
//   const timerRef = useRef<number | null>(null)

//   useEffect(() => {
//     if (reduceMotion || paused) return
//     timerRef.current = window.setInterval(() => {
//       setIndex((i) => (i + 1) % heroSlides.length)
//     }, INTERVAL)
//     return () => {
//       if (timerRef.current) window.clearInterval(timerRef.current)
//     }
//   }, [reduceMotion, paused])

//   useEffect(() => {
//     if (isMobile) {
//       const slide = heroSlides[index]
//       // Non-intrusive toast hint for mobile visitors
//       toast({
//         title: slide.title,
//         description: "Tap to learn more or request a quote.",
//         duration: 2200,
//       })
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [index, isMobile])

//   return (
//     <section className="relative isolate overflow-hidden">
//       {/* Videos stack */}
//       <div className="relative h-[70vh] md:h-[80vh]">
//         {heroSlides.map((s, i) => (
//           <video
//             key={s.title}
//             className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
//               i === index ? "opacity-100" : "opacity-0"
//             }`}
//             src={s.videoSrc}
//             poster={s.poster}
//             autoPlay={!reduceMotion}
//             muted
//             loop
//             playsInline
//             aria-hidden={i !== index}
//           />
//         ))}

//         {/* Caption overlay */}
//         <div className="absolute inset-0 bg-black/20" />
//         <div className="relative z-10 mx-auto flex h-full max-w-6xl items-end px-4 pb-10 md:px-6">
//           <div
//             key={index}
//             className="w-full text-white transition-all duration-500 will-change-transform animate-in fade-in slide-in-from-bottom-4"
//           >
//             <h1 className="text-balance font-sans text-4xl font-semibold tracking-tight md:text-6xl">
//               {heroSlides[index].title}
//             </h1>
//             <p className="mt-3 max-w-2xl text-pretty font-sans text-base leading-relaxed md:text-lg">
//               {heroSlides[index].subtitle}
//             </p>
//             {heroSlides[index].cta && (
//               <Link
//                 href={heroSlides[index].cta!.href}
//                 className="mt-6 inline-block rounded-md bg-(--color-primary) px-5 py-2.5 font-medium text-(--color-on-primary) transition-colors hover:bg-(--color-primary-600) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
//               >
//                 {heroSlides[index].cta!.label}
//               </Link>
//             )}

//             {/* Controls */}
//             <div className="mt-6 flex items-center gap-3">
//               <button
//                 aria-label="Previous slide"
//                 onClick={() => setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)}
//                 className="rounded bg-black/40 px-3 py-1.5 text-sm text-white hover:bg-black/55"
//               >
//                 Prev
//               </button>
//               <button
//                 aria-label={paused ? "Play slides" : "Pause slides"}
//                 onClick={() => setPaused((p) => !p)}
//                 className="rounded bg-black/40 px-3 py-1.5 text-sm text-white hover:bg-black/55"
//               >
//                 {paused ? "Play" : "Pause"}
//               </button>
//               <button
//                 aria-label="Next slide"
//                 onClick={() => setIndex((i) => (i + 1) % heroSlides.length)}
//                 className="rounded bg-black/40 px-3 py-1.5 text-sm text-white hover:bg-black/55"
//               >
//                 Next
//               </button>
//             </div>

//             {/* Dots */}
//             <div className="mt-4 flex gap-2">
//               {heroSlides.map((_, i) => (
//                 <button
//                   key={i}
//                   aria-label={`Go to slide ${i + 1}`}
//                   onClick={() => setIndex(i)}
//                   className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-white" : "bg-white/50 hover:bg-white/80"}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { heroSlides } from "@/lib/site-data"
import { useIsMobile } from "@/hooks/use-mobile-extra"
import { useToast } from "@/hooks/use-toast"

const INTERVAL = 6000

export default function HeroRotator() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const isMobile = useIsMobile(768)
  const { toast } = useToast()
  const reduceMotion = useMemo(
    () => (typeof window !== "undefined" ? window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches : false),
    [],
  )
  const timerRef = useRef<number | null>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {
    if (reduceMotion || paused) return
    timerRef.current = window.setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setIndex((i) => (i + 1) % heroSlides.length)
        setIsTransitioning(false)
      }, 600)
    }, INTERVAL)
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [reduceMotion, paused])

  useEffect(() => {
    if (isMobile) {
      const slide = heroSlides[index]
      // Non-intrusive toast hint for mobile visitors
      toast({
        title: slide.title,
        description: "Tap to learn more or request a quote.",
        duration: 2200,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, isMobile])

  const handleIndexChange = (newIndex: number) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setIndex(newIndex)
      setIsTransitioning(false)
    }, 400)
  }

  return (
    <section className="relative isolate overflow-hidden">
      {/* Videos stack */}
      <div className="relative h-[70vh] md:h-[85vh]">
        {heroSlides.map((s, i) => {
          const isActive = i === index
          return (
            <video
              key={`video-${i}-${s.title}`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                isActive ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
              src={s.videoSrc}
              poster={s.poster}
              autoPlay={isActive && !reduceMotion}
              muted
              loop
              playsInline
              aria-hidden={!isActive}
            />
          )
        })}

        {/* Enhanced gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" />
        
        {/* Center-aligned content */}
        <div className="relative z-10 mx-auto flex h-full max-w-5xl items-center justify-center px-4 md:px-6">
          <div className="w-full text-center text-white">
            <h1
              className={`text-balance font-sans text-4xl font-bold tracking-tight md:text-7xl transition-all duration-500 ${
                isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              }`}
            >
              {heroSlides[index].title}
            </h1>
            
            <p
              className={`mt-4 md:mt-6 max-w-3xl mx-auto text-pretty font-sans text-base md:text-xl leading-relaxed transition-all duration-500 delay-75 ${
                isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              }`}
            >
              {heroSlides[index].subtitle}
            </p>
            
            {heroSlides[index].cta && (
              <div
                className={`mt-6 md:mt-8 transition-all duration-500 delay-100 ${
                  isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                }`}
              >
                <Link
                  href={heroSlides[index].cta!.href}
                  className="inline-block rounded-md bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 shadow-lg"
                >
                  {heroSlides[index].cta!.label}
                </Link>
              </div>
            )}

            {/* Controls */}
            <div
              className={`mt-6 md:mt-8 flex items-center justify-center gap-3 transition-all duration-500 delay-150 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            >
              <button
                aria-label="Previous slide"
                onClick={() => handleIndexChange((index - 1 + heroSlides.length) % heroSlides.length)}
                className="rounded-md bg-black/40 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:bg-black/60 transition-colors"
              >
                Prev
              </button>
              <button
                aria-label={paused ? "Play slides" : "Pause slides"}
                onClick={() => setPaused((p) => !p)}
                className="rounded-md bg-black/40 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:bg-black/60 transition-colors"
              >
                {paused ? "Play" : "Pause"}
              </button>
              <button
                aria-label="Next slide"
                onClick={() => handleIndexChange((index + 1) % heroSlides.length)}
                className="rounded-md bg-black/40 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:bg-black/60 transition-colors"
              >
                Next
              </button>
            </div>

            {/* Dots */}
            <div
              className={`mt-5 flex justify-center gap-2 transition-all duration-500 delay-150 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            >
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => handleIndexChange(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? "bg-white w-10" : "bg-white/50 hover:bg-white/80 w-2.5"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}