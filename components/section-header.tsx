"use client"

import type { CSSProperties, ReactNode } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const { ref, isInView } = useInView(0.15)
  return (
    <div
      ref={ref}
      data-in={isInView}
      className={cn("reveal", className)}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

export function SectionHeader({
  index,
  title,
  kicker,
  children,
}: {
  index: string
  title: ReactNode
  kicker?: string
  children?: ReactNode
}) {
  return (
    <Reveal className="mb-12 md:mb-16 border-t border-border pt-6 grid gap-6 md:grid-cols-12">
      <p className="label md:col-span-3">
        <span className="text-primary">{index}</span> / {kicker}
      </p>
      <div className="md:col-span-9">
        <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em] text-balance">{title}</h2>
        {children && <div className="mt-5 max-w-xl text-muted-foreground text-pretty">{children}</div>}
      </div>
    </Reveal>
  )
}
