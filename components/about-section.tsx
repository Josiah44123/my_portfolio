import { Reveal, SectionHeader } from "@/components/section-header"

const PRINCIPLES = [
  { title: "Solve the real problem", body: "Start from the people using it. Tools should genuinely help, not just demo well." },
  { title: "Craft that lasts", body: "Readable, maintainable code that the next person can pick up without a tour." },
  { title: "Stay curious", body: "Always learning — new stacks, new domains, and better ways to explain them." },
]

export function AboutSection() {
  return (
    <section id="about" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="01" kicker="About" title={<>Code, clarity, <em className="text-primary">and purpose.</em></>} />

        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <figure className="md:sticky md:top-28">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary">
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Josiah Lamuel Rosell"
                  className="size-full object-cover grayscale-[35%] transition-[filter,transform] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <figcaption className="label mt-3 flex justify-between">
                <span>Josiah L. Rosell</span>
                <span>BSCS · DLSL</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="font-serif text-3xl leading-snug tracking-[-0.01em] text-pretty md:text-4xl">
                I&apos;m a Computer Science student at De La Salle Lipa, passionate about software development, digital
                solutions, and communication-focused technology.
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              <p>
                I enjoy building projects that balance technical depth with clarity, usability, and real-world impact.
                Beyond coding, I value clear communication, thoughtful design, and translating complex ideas into
                accessible solutions.
              </p>
              <p>
                Technology isn&apos;t just about code — it&apos;s about creating tools that help people, tell meaningful
                stories, and solve real problems. I bring continuous learning, curiosity, and purpose to everything I
                build.
              </p>
              <p className="text-foreground">
                Open to internships, mentorships, and collaborations that create real-world impact through technology.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ol className="mt-14 border-t border-border">
                {PRINCIPLES.map((p, i) => (
                  <li key={p.title} className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-border py-5">
                    <span className="label pt-1 transition-colors group-hover:text-primary">0{i + 1}</span>
                    <div>
                      <h3 className="font-medium">{p.title}</h3>
                      <p className="mt-1 text-muted-foreground">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
