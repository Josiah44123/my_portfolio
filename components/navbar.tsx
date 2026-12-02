"use client"

import { useState, useEffect, useRef, useLayoutEffect } from "react"
import { useTheme } from "@/components/theme-provider"
import { Moon, Sun, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const listRef = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    // Scrollspy: whichever section crosses the middle band of the viewport is active.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s))
    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  // Slide the highlight pill under the active link.
  useLayoutEffect(() => {
    const el = listRef.current?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`)
    setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null)
  }, [active])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full border px-2 py-2 transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled || open
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <a href="#home" className="press flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium">
          <span className="grid size-6 place-items-center rounded-full bg-foreground font-serif text-[0.95rem] italic text-background">
            j
          </span>
          <span className="hidden sm:inline">Josiah Rosell</span>
        </a>

        <div ref={listRef} className="relative hidden items-center md:flex">
          {pill && (
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 rounded-full bg-secondary transition-[transform,width] duration-300 ease-[var(--ease-out)]"
              style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
            />
          )}
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm transition-colors duration-200",
                active === item.href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="press grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label={mounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme` : "Toggle theme"}
          >
            {mounted && (resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />)}
          </button>
          <a
            href="#contact"
            className="press hidden rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background sm:inline-block"
          >
            Say hello
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="press grid size-9 place-items-center rounded-full hover:bg-secondary md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="rise mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-background/95 p-2 backdrop-blur-md md:hidden"
          style={{ animationDuration: "250ms" }}
        >
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between rounded-xl px-4 py-3 text-lg hover:bg-secondary"
            >
              {item.label}
              <span className="label">0{i + 1}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
