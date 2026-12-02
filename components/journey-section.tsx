"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Reveal, SectionHeader } from "@/components/section-header"
import { cn } from "@/lib/utils"

type Kind = "education" | "experience" | "award"

interface TimelineItem {
  id: string
  type: Kind
  title: string
  organization: string
  location?: string
  period: string
  description?: string
  details?: string[]
  highlight?: string
}

const timelineData: TimelineItem[] = [
  {
    id: "dlsl",
    type: "education",
    title: "Bachelor's Degree in Computer Science",
    organization: "De La Salle Lipa",
    location: "Lipa City, Batangas",
    period: "Aug 2024 – Jun 2028",
    description:
      "Currently pursuing Computer Science with focus on software development, data structures, algorithms, and system design.",
    details: [
      "Core courses: Object-Oriented Programming, Data Structures, Algorithms",
      "Active member of Junior Philippine Computer Society (JPCS)",
      "Expanding skills in full-stack development and AI technologies",
    ],
  },
  {
    id: "dlsl-dl-running",
    type: "award",
    title: "Dean's Lister - 3rd Honors",
    organization: "De La Salle Lipa",
    period: "1st Sem, A.Y. 2025-2026",
    description: "Achieved Third Honors distinction during the first semester of the second year.",
  },
  {
    id: "jpcs-president",
    type: "experience",
    title: "Executive President",
    organization: "Junior Philippine Computer Society (DLSL Chapter)",
    location: "De La Salle Lipa",
    period: "Apr 2026 – Present",
    description:
      "Serving as the President for the 2026-2027 academic year, leading the university's premier computer science organization.",
    details: [
      "Leads the strategic direction and overall management of the organization",
      "Finalized major officer reorganizations and appointments for the upcoming term",
      "Works closely with internal and external officials",
      "Coordinates with other university organizations and industry partners",
    ],
    highlight: "Current",
  },
  {
    id: "jpcs-project-head",
    type: "experience",
    title: "Project Head for External Affairs",
    organization: "Junior Philippine Computer Society (DLSL Chapter)",
    location: "De La Salle Lipa",
    period: "Jun 2025 – Apr 2026",
    description:
      "Leading external and organizational communication for the university's premier computer science organization.",
    details: [
      "Leads external organizational communication for projects and events",
      "Applies project management for events, collaborations, and planning",
      "Works closely with internal and external officials",
      "Coordinates with other university organizations and industry partners",
    ],
  },
  {
    id: "dlsl-dl-1y2s",
    type: "award",
    title: "Dean's Lister - 2nd Honors",
    organization: "De La Salle Lipa",
    period: "2nd Sem, A.Y. 2024-2025",
    description: "Achieved Second Honors distinction during the second semester of the first year.",
  },
  {
    id: "nstp-lingkod",
    type: "award",
    title: "NSTP Lingkod Award",
    organization: "De La Salle Lipa",
    period: "June 5, 2025",
    description: "Recognized for outstanding service and dedication to the National Service Training Program.",
  },
  {
    id: "dlsl-dl-1y1s",
    type: "award",
    title: "Dean's Lister - 2nd Honors",
    organization: "De La Salle Lipa",
    period: "1st Sem, A.Y. 2024-2025",
    description: "Achieved Second Honors distinction during the first semester of the first year.",
  },
  {
    id: "mayor-excellence",
    type: "award",
    title: "Mayor's Academic Excellence Award",
    organization: "Municipality of Marilao, Bulacan",
    period: "2024",
    description: "Special recognition awarded by the former Mayor of Marilao upon graduating Senior High School.",
    details: ["Awarded during Grade 12 graduation", "Recognized for academic performance and community potential"],
  },
  {
    id: "honors-shs",
    type: "award",
    title: "With High Honors – Senior High School",
    organization: "Barcelona Academy",
    period: "2022 – 2024",
    description: "Achieved With High Honors distinction throughout Senior High School in the STEM strand.",
  },
  {
    id: "barcelona-shs",
    type: "education",
    title: "Senior High School – STEM Strand",
    organization: "Barcelona Academy",
    location: "Marilao, Bulacan",
    period: "2022 – 2024",
    description:
      "Completed Science, Technology, Engineering, and Mathematics strand with consistent academic excellence.",
    details: [
      "Specialized in advanced mathematics and science subjects",
      "Developed strong foundation in research and analytical thinking",
      "Graduated with High Honors",
    ],
    highlight: "With High Honors",
  },
  {
    id: "honors-jhs",
    type: "award",
    title: "Consistent With High Honors – Junior High School",
    organization: "Barcelona Academy",
    period: "2018 – 2022",
    description: "Maintained With High Honors standing consistently from Grade 7 through Grade 10.",
    details: [
      "Grade 7 – With High Honors",
      "Grade 8 – With High Honors",
      "Grade 9 – With High Honors",
      "Grade 10 – With High Honors",
    ],
  },
  {
    id: "barcelona-jhs",
    type: "education",
    title: "Junior High School (Grades 7-10)",
    organization: "Barcelona Academy",
    location: "Marilao, Bulacan",
    period: "2018 – 2022",
    description: "Completed junior high school education with consistent academic honors throughout all grade levels.",
    details: [
      "Consistent With High Honors recipient",
      "Developed early interest in technology and programming",
      "Active participation in academic competitions",
    ],
    highlight: "Consistent High Honors",
  },
]

const TABS: { id: Kind; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "award", label: "Awards" },
]

function Row({ item, open, onToggle }: { item: TimelineItem; open: boolean; onToggle: () => void }) {
  const expandable = Boolean(item.details?.length)
  const panelId = `${item.id}-details`
  const body = (
    <>
      <span className="label pt-1.5 md:col-span-3">{item.period}</span>
      <span className="md:col-span-8">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-xl font-medium tracking-tight md:text-2xl">{item.title}</span>
          {item.highlight && (
            <span className="rounded-full border border-primary/40 px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-primary">
              {item.highlight}
            </span>
          )}
        </span>
        <span className="mt-1 block text-muted-foreground">
          {item.organization}
          {item.location && <> · {item.location}</>}
        </span>
        {item.description && <span className="mt-3 block max-w-2xl text-pretty text-muted-foreground">{item.description}</span>}
      </span>
      {expandable && (
        <span className="hidden justify-end pt-1.5 md:col-span-1 md:flex">
          <Plus
            aria-hidden
            className={cn("size-5 transition-transform duration-300 ease-[var(--ease-out)]", open && "rotate-45 text-primary")}
          />
        </span>
      )}
    </>
  )

  return (
    <li className="border-b border-border">
      {expandable ? (
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group grid w-full gap-2 py-7 text-left transition-colors hover:bg-secondary/40 md:grid-cols-12 md:gap-6 md:px-3"
        >
          {body}
        </button>
      ) : (
        <div className="grid gap-2 py-7 md:grid-cols-12 md:gap-6 md:px-3">{body}</div>
      )}

      {expandable && (
        // grid-rows 0fr→1fr animates height without measuring.
        <div
          id={panelId}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)]",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden" inert={!open}>
            <ul className="space-y-2 pb-7 md:ml-[25%] md:px-3 md:pl-6">
              {item.details!.map((d) => (
                <li key={d} className="flex gap-3 text-muted-foreground">
                  <span className="text-primary">—</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </li>
  )
}

export function JourneySection() {
  const [tab, setTab] = useState<Kind>("experience")
  const [openId, setOpenId] = useState<string | null>("jpcs-president")
  const items = timelineData.filter((i) => i.type === tab)

  return (
    <section id="journey" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="02" kicker="Journey" title={<>Where I&apos;ve been, <em className="text-primary">what I&apos;ve led.</em></>} />

        <Reveal>
          <div role="tablist" aria-label="Journey category" className="mb-6 flex flex-wrap gap-2">
            {TABS.map((t) => {
              const count = timelineData.filter((i) => i.type === t.id).length
              const selected = tab === t.id
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "press rounded-full border px-4 py-2 text-sm transition-colors",
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {t.label} <span className="ml-1 font-mono text-xs opacity-60">{count}</span>
                </button>
              )
            })}
          </div>

          <ul key={tab} role="tabpanel" className="rise border-t border-border" style={{ animationDuration: "400ms" }}>
            {items.map((item) => (
              <Row
                key={item.id}
                item={item}
                open={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
