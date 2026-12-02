"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Github, X } from "lucide-react"
import { Reveal, SectionHeader } from "@/components/section-header"
import { cn } from "@/lib/utils"

type Category = "Web App" | "Software" | "Design"

interface Project {
  title: string
  description: string
  tags: string[]
  github: string
  demo: string
  category: Category
  image?: string
  award?: string
  details: {
    overview: string
    features: string[]
    technologies: string[]
    challenges: string
    outcome: string
  }
}

const projects: Project[] = [
  {
    title: "VeriFund",
    award: "4th Place · InterCICSkwela 2026 Hackathon",
    description:
      "A last-mile aid distribution platform bringing transparency and accountability to social assistance programs using digital verification, QR codes, and biometric authentication.",
    tags: ["Next.js", "Supabase", "TypeScript", "QR Codes"],
    github: "https://github.com/Josiah44123/VeriFundPH_Social-Aid-Distribution",
    demo: "https://verifundph.vercel.app",
    category: "Web App",
    image: "/images/verifund.jpg",
    details: {
      overview:
        "VeriFundPH is a comprehensive last-mile aid distribution platform designed to replace paper-based systems with digital verification. It eliminates fraud through QR codes and biometric verification, ensuring each registered beneficiary receives aid exactly once while maintaining real-time tracking and transparency across all stakeholders.",
      features: [
        "Field Console for field officers to register and distribute aid with QR code scanning",
        "Citizen Portal allowing beneficiaries to view allocations and monitor claims",
        "LGU Management System for administrators to manage distributions and generate audit reports",
        "Real-time fraud detection flagging duplicate registrations and claims",
        "Biometric verification integration for secure beneficiary authentication",
        "Immutable audit log tracking every transaction for compliance",
        "Live distribution monitoring and resource allocation optimization",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS", "QR Code Library", "Biometric API", "Real-time Database"],
      challenges:
        "Building a secure, scalable system that handles biometric verification, QR scanning, and real-time synchronization across multiple field teams while ensuring data integrity and preventing duplicate aid distribution in remote areas with inconsistent connectivity.",
      outcome:
        "Achieved 4th Place at InterCICSkwela 2026 Hackathon. Successfully demonstrated a working prototype that reduces aid distribution fraud by 100%, cuts processing time by 80%, and maintains an immutable audit trail for government accountability. Currently deployed and operational at verifundph.vercel.app.",
    },
  },
  {
    title: "AnimoSpace",
    description:
      "A Digital Twin Platform for the Mabini Building featuring real-time occupancy tracking, intelligent lab booking, streamlined equipment management, and unified facility oversight.",
    tags: ["Digital Twin", "Smart Campus", "Facility Management", "Analytics"],
    github: "#",
    demo: "#",
    category: "Web App",
    image: "/images/animospace.jpg",
    details: {
      overview:
        "AnimoSpace brings the Mabini Building into the digital age. It serves as a Smart Campus Hub that provides real-time occupancy tracking across 6 floors and 72 classrooms, managing facilities and equipment for over 2,500 active users through a unified platform.",
      features: [
        "Interactive Digital Twin with real-time color-coded floor maps for occupancy and maintenance status",
        "Lab Facilities & Booking with an admin approval workflow and automated email notifications",
        "Equipment Management system featuring digital borrowing slips and multi-day ledgers",
        "Integrated Maintenance Ticketing for reporting issues with real-time status updates",
        "Lost & Found Hub with smart matching and location-based tracking",
        "Role-specific Analytics & Dashboards tailored for students, admins, lab assistants, and maintenance staff",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Real-time Database"],
      challenges:
        "Digitizing a complex physical environment and creating a cohesive system that handles the overlapping needs of different campus stakeholders, from lab assistants managing equipment prep to maintenance staff scheduling cleanings.",
      outcome:
        "Transformed Mabini Building into a smart facility, streamlining equipment requisitions, improving room utilization, and providing actionable insights and full audit logs for campus administrators.",
    },
  },
  {
    title: "Chick Stacker",
    description:
      "A custom game engine built with HTML5 Canvas and Next.js App Router — my first full Supabase integration, powering a secure, real-time leaderboard via dedicated API routes.",
    tags: ["Next.js", "Canvas API", "Supabase", "TypeScript"],
    github: "https://github.com/Josiah44123/stacking-game",
    demo: "https://chickstack.vercel.app",
    category: "Web App",
    image: "/images/chicks.jpg",
    details: {
      overview:
        "A fun, addictive stacking game where you build towers by placing chicks strategically. The game features responsive controls, smooth animations, and an engaging leaderboard system.",
      features: [
        "Real-time multiplayer leaderboard powered by Supabase",
        "Custom game engine with Canvas API for smooth rendering",
        "TypeScript for type-safe development",
        "Responsive design that works on all devices",
        "Score tracking and player statistics",
      ],
      technologies: ["Next.js 16", "Canvas API", "Supabase", "TypeScript", "Tailwind CSS"],
      challenges:
        "Implementing a smooth physics engine and creating a secure, real-time leaderboard system that handles concurrent updates.",
      outcome: "Successfully delivered a production-ready game with 100+ players and a fully functional leaderboard system.",
    },
  },
  {
    title: "Java Output Challenge",
    description:
      "An interactive quiz with 'Classic' and 'Event' modes that challenges developers to predict Java code output, with dynamic questions, real-time scoring, and IDE-style syntax highlighting.",
    tags: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Josiah44123/java-output-game",
    demo: "https://java-output-game.vercel.app",
    category: "Web App",
    image: "/images/java.jpg",
    details: {
      overview:
        "An educational game that helps Java developers practice code output prediction. Features multiple difficulty levels, detailed explanations, and a competitive leaderboard.",
      features: [
        "Two game modes: Classic and Event-based challenges",
        "Dynamic question generation with varying difficulty",
        "IDE-inspired syntax highlighting for code clarity",
        "Real-time scoring and performance metrics",
        "Detailed explanations for every question",
      ],
      technologies: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion"],
      challenges:
        "Creating a robust question generation system that provides varied, accurate Java code challenges while maintaining engaging gameplay.",
      outcome: "Launched with 200+ questions and serves 1000+ monthly users seeking Java interview preparation.",
    },
  },
  {
    title: "Elevate",
    description:
      "A mobile-first UI/UX project balancing productivity with personal wellness: an integrated task manager, health hub, and focus mode with Pomodoro timers.",
    tags: ["Figma", "UI/UX", "HCI", "Prototyping"],
    github:
      "https://www.figma.com/proto/viCKZfz0pLVMijceZvLrFq/Group2_Elevate?node-id=1484-1170&p=f&t=Qf4S2YY6AqNiXae7-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1484%3A347&show-proto-sidebar=1",
    demo: "https://www.figma.com/proto/viCKZfz0pLVMijceZvLrFq/Group2_Elevate?node-id=1593-13388&p=f&t=Qf4S2YY6AqNiXae7-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1593%3A13379&show-proto-sidebar=1",
    category: "Design",
    image: "/images/elevate.jpg",
    details: {
      overview:
        "A holistic wellness and productivity app designed with user-centered design principles. Balances task management with mental health and wellness features.",
      features: [
        "Integrated task manager with smart prioritization",
        "Health hub with wellness tracking",
        "Focus mode with customizable Pomodoro timers",
        "Mobile-first responsive design",
        "Dark mode support for eye comfort",
      ],
      technologies: ["Figma", "UI/UX Design", "Human-Computer Interaction", "Prototyping", "User Research"],
      challenges:
        "Designing an interface that balances multiple features (productivity, wellness, health) without overwhelming users or sacrificing usability.",
      outcome:
        "Delivered a comprehensive design system with 50+ screens, interactive prototypes, and positive user testing feedback (4.6/5 average).",
    },
  },
  {
    title: "Productivity Hub",
    description:
      "A personal dashboard with real-time task tracking, dynamic progress visualization, and integrated resource management tools.",
    tags: ["React", "Node.js", "Tailwind CSS"],
    github: "https://github.com/Josiah44123/v1productivity-app",
    demo: "https://personalizedproductivityhub.vercel.app",
    category: "Web App",
    image: "/images/productivity.jpg",
    details: {
      overview:
        "A comprehensive productivity dashboard designed for personal task management and progress tracking. Features real-time updates, beautiful visualizations, and an intuitive interface.",
      features: [
        "Real-time task tracking with instant updates",
        "Dynamic progress bars and completion visualizations",
        "Resource management and time allocation tools",
        "Customizable workflows and task categories",
        "Data persistence with cloud sync",
      ],
      technologies: ["React 19", "Node.js", "Tailwind CSS", "Express.js", "MongoDB"],
      challenges: "Creating a performant dashboard that handles real-time updates without lag while maintaining a clean, intuitive UI.",
      outcome: "Delivered a fully functional productivity tool with 50+ active users and 4.8/5 user satisfaction rating.",
    },
  },
  {
    title: "Advanced Banking System",
    description:
      "A terminal-based banking simulation demonstrating core OOP: secure authentication, polymorphic transactions, admin dashboards, and file-based persistence.",
    tags: ["Java", "OOP", "File Handling", "CLI"],
    github: "https://github.com/Josiah44123/C2A-OOProg-Finals",
    demo: "https://github.com/Josiah44123/C2A-OOProg-Finals",
    category: "Software",
    details: {
      overview:
        "A comprehensive banking system demonstrating advanced OOP principles including polymorphism, encapsulation, and inheritance. Includes admin and customer interfaces.",
      features: [
        "Secure user authentication with encrypted passwords",
        "Multiple account types with polymorphic behavior",
        "Transaction history and account management",
        "Admin dashboard for system management",
        "File-based persistence for data storage",
      ],
      technologies: ["Java", "OOP Principles", "File I/O", "CLI Interface"],
      challenges:
        "Implementing a secure authentication system and designing polymorphic classes to handle different account and transaction types.",
      outcome:
        "Achieved 95% accuracy in transaction handling with full admin capabilities and demonstrated mastery of OOP concepts.",
    },
  },
  {
    title: "Data Structures Visualizer",
    description:
      "Core data structures (BST, linked lists, stacks, queues) built from scratch, with a focus on algorithmic efficiency and real-time visualization of operations.",
    tags: ["Java", "Algorithms", "Data Structures", "Visualization"],
    github: "https://github.com/Josiah44123/C2A-Datastrc-Finals",
    demo: "https://github.com/Josiah44123/C2A-Datastrc-Finals",
    category: "Software",
    details: {
      overview:
        "An educational tool for learning data structures through implementation and visualization. Includes hands-on experience building BST, Linked Lists, Stacks, and Queues from scratch.",
      features: [
        "Implementation of core data structures from scratch",
        "Real-time visualization of data operations",
        "Step-by-step algorithm walkthroughs",
        "Performance complexity analysis",
        "Interactive testing and experimentation",
      ],
      technologies: ["Java", "Data Structures", "Algorithms", "Algorithm Analysis"],
      challenges:
        "Creating accurate visualizations that clearly show how operations affect the internal structure of each data structure.",
      outcome:
        "Built a comprehensive system demonstrating deep understanding of data structures with optimized implementations for each type.",
    },
  },
]

const CATEGORIES = ["All", "Web App", "Software", "Design"] as const
const isLink = (href: string) => href && href !== "#"

// Typographic stand-in for projects without a screenshot.
function Cover({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return <img src={project.image} alt="" loading="lazy" className={cn("size-full object-cover", className)} />
  }
  return (
    <span className={cn("grid size-full place-items-center bg-secondary p-6", className)}>
      <span className="text-center font-serif text-3xl italic leading-tight text-muted-foreground">{project.title}</span>
    </span>
  )
}

// Floating preview that eases toward the cursor (desktop with a fine pointer only).
function useCursorFollow() {
  const el = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const raf = useRef(0)

  const loop = () => {
    pos.current.x += (target.current.x - pos.current.x) * 0.16
    pos.current.y += (target.current.y - pos.current.y) * 0.16
    if (el.current) el.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
    raf.current = requestAnimationFrame(loop)
  }

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return {
    el,
    move: (x: number, y: number) => {
      target.current = { x, y }
    },
    start: (x: number, y: number) => {
      pos.current = { x, y }
      target.current = { x, y }
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(loop)
    },
    stop: () => cancelAnimationFrame(raf.current),
  }
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (project && !ref.current?.open) ref.current?.showModal()
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[88vh] w-[min(52rem,calc(100%-2rem))] overflow-hidden rounded-xl border border-border bg-background p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="rise flex max-h-[88vh] flex-col" style={{ animationDuration: "350ms" }}>
          <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
            <div>
              <p className="label">{project.category}</p>
              <h2 id="project-dialog-title" className="mt-1 text-xl font-medium tracking-tight">
                {project.title}
              </h2>
            </div>
            <button
              onClick={() => ref.current?.close()}
              className="press grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="space-y-10 overflow-y-auto px-6 py-6">
            <div className="aspect-[16/9] overflow-hidden rounded-lg bg-secondary">
              <Cover project={project} />
            </div>

            {project.award && <p className="font-serif text-2xl italic text-primary">{project.award}</p>}
            <p className="text-lg leading-relaxed text-pretty">{project.details.overview}</p>

            <div className="grid gap-10 md:grid-cols-[10rem_1fr]">
              <h3 className="label">Key features</h3>
              <ul className="space-y-3">
                {project.details.features.map((f) => (
                  <li key={f} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary">—</span>
                    {f}
                  </li>
                ))}
              </ul>

              <h3 className="label">Stack</h3>
              <p className="text-muted-foreground">{project.details.technologies.join(" · ")}</p>

              <h3 className="label">Challenge</h3>
              <p className="leading-relaxed text-muted-foreground">{project.details.challenges}</p>

              <h3 className="label">Outcome</h3>
              <p className="leading-relaxed text-muted-foreground">{project.details.outcome}</p>
            </div>
          </div>

          {(isLink(project.github) || isLink(project.demo)) && (
            <div className="flex flex-wrap gap-2 border-t border-border px-6 py-4">
              {isLink(project.demo) && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                >
                  {project.category === "Design" ? "Open prototype" : "Live demo"} <ArrowUpRight className="size-4" />
                </a>
              )}
              {isLink(project.github) && project.github !== project.demo && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40"
                >
                  {project.category === "Design" ? (
                    "Full flow"
                  ) : (
                    <>
                      <Github className="size-4" /> Source
                    </>
                  )}
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All")
  const [selected, setSelected] = useState<Project | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const follow = useCursorFollow()

  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="03" kicker="Selected work" title={<>Things I&apos;ve <em className="text-primary">built.</em></>}>
          Hackathon entries, campus systems, games and coursework. Open any project for the full story.
        </SectionHeader>

        <Reveal>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={cn(
                    "press rounded-full border px-4 py-2 text-sm transition-colors",
                    filter === c
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="label" aria-live="polite">
              {list.length} project{list.length === 1 ? "" : "s"}
            </p>
          </div>

          <ul
            className="border-t border-border"
            onPointerEnter={(e) => e.pointerType === "mouse" && follow.start(e.clientX, e.clientY)}
            onPointerMove={(e) => follow.move(e.clientX, e.clientY)}
            onPointerLeave={() => {
              setHovered(null)
              follow.stop()
            }}
          >
            {list.map((p, i) => (
              <li key={p.title} className="border-b border-border">
                <button
                  onClick={() => setSelected(p)}
                  onPointerEnter={() => setHovered(p.title)}
                  onFocus={() => setHovered(null)}
                  className={cn(
                    "group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-3 py-6 text-left transition-opacity duration-300 md:grid-cols-[3rem_1fr_14rem_7rem_2rem] md:py-8",
                    hovered && hovered !== p.title && "md:opacity-40",
                  )}
                >
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-2xl font-medium tracking-tight transition-transform duration-300 ease-[var(--ease-out)] md:text-4xl md:group-hover:translate-x-2">
                      {p.title}
                    </span>
                    {p.award && <span className="mt-1 block font-serif text-lg italic text-primary">{p.award}</span>}
                    <span className="mt-2 block max-w-xl text-sm text-muted-foreground text-pretty md:hidden">{p.description}</span>
                  </span>
                  <span className="hidden text-sm text-muted-foreground md:block">{p.tags.slice(0, 3).join(" · ")}</span>
                  <span className="label hidden md:block">{p.category}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-muted-foreground transition-[transform,color] duration-300 ease-[var(--ease-out)] group-hover:rotate-45 group-hover:text-primary"
                  />
                  {/* Touch screens have no hover preview, so show the image inline. */}
                  <span className="col-span-2 col-start-2 block aspect-[16/9] overflow-hidden rounded-lg bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hidden">
                    <Cover project={p} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div
        ref={follow.el}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
      >
        <div
          className={cn(
            "relative -translate-x-1/2 -translate-y-1/2 aspect-[4/3] w-80 overflow-hidden rounded-lg bg-secondary shadow-2xl transition-[opacity,scale] duration-300 ease-[var(--ease-out)]",
            hovered ? "scale-100 opacity-100" : "scale-90 opacity-0",
          )}
        >
          {projects.map((p) => (
            <div
              key={p.title}
              className={cn("absolute inset-0 transition-opacity duration-300", hovered === p.title ? "opacity-100" : "opacity-0")}
            >
              <Cover project={p} />
            </div>
          ))}
        </div>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
