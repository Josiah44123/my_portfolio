import { ArrowUpRight } from "lucide-react"
import { Reveal, SectionHeader } from "@/components/section-header"

const publication = {
  title: "Financial Challenges and Coping Mechanisms Among Filipino Parents of Grade 11 Students",
  date: "February 2023",
  publisher: "International Journal of Academic Multidisciplinary Research (IJAMR)",
  description:
    "This research paper employs a qualitative design to explore the financial difficulties and coping strategies of Filipino parents of Grade 11 students in Bulacan, Philippines. Through semi-structured interviews and thematic analysis, the study identifies key challenges such as low income, high cost of living, and limited resources. It also highlights common coping mechanisms like budgeting, saving, and side hustles, while noting the significant stress and anxiety parents experience. The study concludes by recommending policy interventions, financial literacy programs, and community support to better assist these families.",
  tags: ["Qualitative Research", "Financial Literacy", "Socioeconomic Issues"],
  link: "https://www.scribd.com/document/667420413/Financial-Challenges-and-Coping-Mechanisms-Among-Filipino-Parents-of-Grade-11-Students-of-Barcelona-Academy",
}

export function PublicationsSection() {
  return (
    <section id="publications" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="05" kicker="Research" title={<>Published <em className="text-primary">work.</em></>} />

        <Reveal className="grid gap-8 md:grid-cols-12">
          <div className="label space-y-2 md:col-span-3">
            <p className="text-primary">High school thesis</p>
            <p>{publication.date}</p>
            <p className="normal-case tracking-normal">{publication.publisher}</p>
          </div>
          <article className="md:col-span-9">
            <h3 className="font-serif text-3xl leading-tight text-balance md:text-4xl">{publication.title}</h3>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground text-pretty">{publication.description}</p>
            <p className="mt-4 text-sm text-muted-foreground/80">{publication.tags.join(" · ")}</p>
            <a
              href={publication.link}
              target="_blank"
              rel="noopener noreferrer"
              className="press group mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              Read on Scribd
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
