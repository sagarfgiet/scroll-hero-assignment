import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: "92%", label: "Customer Satisfaction" },
  { value: "3X", label: "Growth Rate" },
  { value: "120+", label: "Projects Delivered" },
]

function Hero() {

  const heroRef = useRef()
  const titleRef = useRef()
  const statsRef = useRef([])
  const imageRef = useRef()

  useEffect(() => {

    const tl = gsap.timeline()

    tl.from(titleRef.current.children, {
      opacity: 0,
      y: 40,
      stagger: 0.05,
      duration: 0.8,
      ease: "power3.out"
    })

    tl.from(statsRef.current, {
      opacity: 0,
      y: 30,
      stagger: 0.2,
      duration: 0.6
    })

    gsap.to(imageRef.current, {
      y: -200,
      scale: 1.2,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

  }, [])

  const title = "WELCOME ITZ FIZZ".split("")

  return (
    <section
      ref={heroRef}
      className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden"
    >

      <h1
        ref={titleRef}
        className="text-5xl md:text-7xl font-bold tracking-[0.5em] mb-12"
      >
        {title.map((letter, i) => (
          <span key={i} className="inline-block">
            {letter}
          </span>
        ))}
      </h1>

      <div className="flex gap-10 text-center">
        {stats.map((item, i) => (
          <div
            key={i}
            ref={el => statsRef.current[i] = el}
            className="flex flex-col"
          >
            <span className="text-3xl font-bold">{item.value}</span>
            <span className="text-gray-400 text-sm">{item.label}</span>
          </div>
        ))}
      </div>

      <img
        ref={imageRef}
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
        className="absolute bottom-0 w-[500px] opacity-80"
      />

    </section>
  )
}

export default Hero