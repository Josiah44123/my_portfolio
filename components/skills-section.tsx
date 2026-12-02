import { Reveal, SectionHeader } from "@/components/section-header"

// Tools pulled from the projects above, not self-rated percentages.
const STACK = ["Java", "TypeScript", "React", "Next.js", "Supabase", "Tailwind CSS", "Node.js", "Canvas API", "Figma", "SQL"]

const GROUPS = [
  { name: "Technical", skills: ["Java", "Programming", "Research", "Design"] },
  { name: "Leadership", skills: ["Project Management", "Student Leadership", "Presentations", "Business Development"] },
  { name: "Business", skills: ["Property Management", "Real Estate", "Finance", "Maintenance"] },
  { name: "Marketing & AI", skills: ["Creative Strategy", "Advertising", "Artificial Intelligence", "Gen AI Leadership"] },
]

export function SkillsSection() {
  return (
    <section id="skills" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="06" kicker="Skills" title={<>Engineer, <em className="text-primary">organizer, communicator.</em></>}>
          Software engineering, leadership, business and modern AI strategy.
        </SectionHeader>

        <Reveal className="grid gap-4 md:grid-cols-12">
          <h3 className="label md:col-span-3 md:pt-2">Builds with</h3>
          <ul className="flex flex-wrap gap-2 md:col-span-9">
            {STACK.map((s) => (
              <li
                key={s}
                className="rounded-full border border-border px-4 py-2 text-sm transition-colors duration-200 hover:border-primary hover:text-primary"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((g, i) => (
            <Reveal key={g.name} delay={i * 60} className="bg-background p-6">
              <p className="label">
                <span className="text-primary">0{i + 1}</span> {g.name}
              </p>
              <ul className="mt-6 space-y-2.5">
                {g.skills.map((s) => (
                  <li key={s} className="text-lg tracking-tight">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
