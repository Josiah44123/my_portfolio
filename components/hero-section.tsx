"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react"

const FACTS = [
  { k: "Now", v: "President, JPCS — DLSL Chapter" },
  { k: "Recent", v: "4th place, InterCICSkwela 2026 Hackathon" },
  { k: "Standing", v: "Dean's Lister, BS Computer Science" },
]

function useManilaTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])
  return time
}

// Each letter lifts on hover; screen readers get the whole word via aria-label on the h1.
function Letters({ text }: { text: string }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)]:hover:-translate-y-[0.08em]"
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  )
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const time = useManilaTime()

  // Write cursor position straight to CSS vars: no React re-render per mouse move.
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`)
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`)
  }

  return (
    <section
      ref={ref}
      id="home"
      onPointerMove={onPointerMove}
      className="relative flex min-h-[min(100svh,60rem)] flex-col justify-end overflow-hidden px-4 pb-10 pt-28 [--x:75%] [--y:30%]"
    >
      {/* Ambient loop (rendered in-house, ~135 KB). Light theme inverts it so it tints white instead of darkening it. */}
      <video
        ref={(v) => {
          // Reduced motion: keep the still first frame instead of looping.
          if (v && matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause()
        }}
        aria-hidden
        autoPlay
        onPlay={(e) => matchMedia("(prefers-reduced-motion: reduce)").matches && e.currentTarget.pause()}
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/hero-poster.jpg"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-35 [filter:invert(1)_hue-rotate(180deg)] mix-blend-multiply dark:opacity-80 dark:[filter:none] dark:mix-blend-screen"
      >
        <source src="/videos/hero.webm" type="video/webm" />
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />

      {/* Dot grid, plus a brighter copy revealed around the cursor. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 text-foreground/[0.09]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to bottom, black 40%, transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 text-primary"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(220px circle at var(--x) var(--y), black, transparent)",
          WebkitMaskImage: "radial-gradient(220px circle at var(--x) var(--y), black, transparent)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="mb-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="rise flex flex-wrap items-center gap-x-6 gap-y-2 label" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span className="flex items-center gap-2 text-foreground">
              <span className="size-1.5 rounded-full bg-accent [animation:pulse-dot_2s_ease-in-out_infinite]" />
              Open to internships
            </span>
            <span>Lipa, PH · {time ?? "--:--"} PHT</span>
            <span className="hidden sm:inline">Portfolio ’26</span>
          </div>
        </div>

        <h1
          aria-label="Josiah Lamuel Rosell"
          className="text-[clamp(3.2rem,11.5vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]"
        >
          <span className="rise block" style={{ "--d": "80ms" } as React.CSSProperties}>
            <Letters text="Josiah Lamuel" />
          </span>
          <span
            className="rise block font-serif font-normal italic tracking-[-0.02em] text-primary"
            style={{ "--d": "160ms" } as React.CSSProperties}
          >
            <Letters text="Rosell" />
            <span aria-hidden className="text-foreground">.</span>
          </span>
        </h1>

        <div className="mt-12 grid gap-10 border-t border-border pt-8 md:grid-cols-12">
          <p
            className="rise text-lg leading-relaxed text-muted-foreground text-pretty md:col-span-5 md:text-xl"
            style={{ "--d": "260ms" } as React.CSSProperties}
          >
            Computer Science student at De La Salle Lipa. I build web apps that make messy, real-world processes —{" "}
            <span className="text-foreground">aid distribution, campus facilities, study tools</span> — simple and
            accountable.
          </p>

          <dl
            className="rise grid gap-3 text-sm md:col-span-4 md:col-start-6"
            style={{ "--d": "340ms" } as React.CSSProperties}
          >
            {FACTS.map((f) => (
              <div key={f.k} className="grid grid-cols-[5.5rem_1fr] gap-3">
                <dt className="label pt-0.5">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>

          <div
            className="rise flex flex-wrap items-start gap-2 md:col-span-3 md:flex-col md:items-end"
            style={{ "--d": "420ms" } as React.CSSProperties}
          >
            <a
              href="#projects"
              className="press group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
            >
              Selected work
              <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <a
              href="/images/CV.pdf"
              download="Josiah_Lamuel_Rosell_CV.pdf"
              className="press inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              Download CV
            </a>
            <div className="flex gap-1 md:mt-2">
              <a
                href="https://github.com/Josiah44123"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="press grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Github className="size-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/josiahlamuelrosell/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="press grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="#contact"
                aria-label="Contact"
                className="press grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
