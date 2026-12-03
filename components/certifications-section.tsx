import { ArrowUpRight } from "lucide-react"
import { Reveal, SectionHeader } from "@/components/section-header"

type Category = "Project Management" | "Networking, IoT & Security" | "Data & AI" | "Development" | "Business & Management"

interface Certification {
  title: string
  issuer: string
  date: string
  credentialId: string
  credentialUrl: string
  skills: string[]
  badge?: string
  category: Category
}

const certifications: Certification[] = [
  {
    title: "Introduction to AI",
    issuer: "MinnaLearn (Elements of AI)",
    date: "Issued Oct 2026",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Artificial Intelligence"],
    category: "Data & AI",
  },
  {
    title: "Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "Issued Sep 2026",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Networking", "Packet Tracer"],
    category: "Networking, IoT & Security",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Issued Aug 2026",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Cybersecurity"],
    category: "Networking, IoT & Security",
  },
  {
    title: "Foundations of Project Management",
    issuer: "Google",
    date: "Issued Jun 2026",
    credentialId: "VCAI6BJXDPM2",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Project Management", "Project Planning"],
    category: "Project Management",
  },
  {
    title: "Digital Marketing Certified",
    issuer: "HubSpot",
    date: "Issued May 2026 · Expires Jun 2027",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Digital Marketing"],
    category: "Business & Management",
  },
  {
    title: "Project Quality Management",
    issuer: "Great Learning",
    date: "Issued Feb 2026",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Quality Management", "Project Management"],
    category: "Project Management",
  },
  {
    title: "Project Management Foundations",
    issuer: "LinkedIn Learning",
    date: "Issued Jun 2025",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Project Management", "Agile"],
    category: "Project Management",
  },
  {
    title: "Essentials of Property Management Work",
    issuer: "Alison",
    date: "Issued Nov 2025",
    credentialId: "5776-53971925",
    credentialUrl: "https://alison.com/certification/check/1aa0e25752",
    skills: ["Real Estate", "Project Management", "Property Management"],
    badge: "CPD Certified",
    category: "Project Management",
  },
  {
    title: "Introduction to IoT and Digital Transformation",
    issuer: "Cisco Networking Academy",
    date: "Issued Feb 2026",
    credentialId: "N/A",
    credentialUrl: "https://www.credly.com/badges/8a19a22c-93f5-41ff-b0f1-35a1929a19c0",
    skills: ["IoT", "Networking", "Digital Transformation"],
    category: "Networking, IoT & Security",
  },
  {
    title: "Introduction to SQL",
    issuer: "DataCamp",
    date: "Issued Jan 2026",
    credentialId: "N/A",
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/course/00cacc3cf6d9879c3c112a1b9cafaf1581272927",
    skills: ["SQL", "Data Management"],
    category: "Data & AI",
  },
  {
    title: "Introduction to AI for Work",
    issuer: "DataCamp",
    date: "Issued Jan 2026",
    credentialId: "N/A",
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/course/409cc1b69e1c090a42a93ae97a228dc0b99e11d0",
    skills: ["AI", "Productivity", "Workflow Automation"],
    category: "Data & AI",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "Issued Jan 2026",
    credentialId: "N/A",
    credentialUrl: "https://www.credly.com/badges/2bf72180-b1e8-4f4c-a71e-1152a3579dcf/public_url",
    skills: ["Data Science", "Data Analysis", "Data Visualization"],
    category: "Data & AI",
  },
  {
    title: "Generative AI for Business Leaders",
    issuer: "LinkedIn Learning",
    date: "Issued Nov 2025",
    credentialId: "N/A",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/6702b5accde429e6f3817d2a85c19540f204c9a94f698034930d6643d8e5e804",
    skills: ["AI", "Generative AI", "Management"],
    category: "Data & AI",
  },
  {
    title: "DLSL – Java Programming 1",
    issuer: "CodeChum",
    date: "Issued Mar 2025",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Java Programming", "OOP"],
    category: "Development",
  },
  {
    title: "Google Ads Creative Certification",
    issuer: "Google Skillshop",
    date: "Issued Nov 2025 · Expired Nov 2026",
    credentialId: "167690530",
    credentialUrl: "https://skillshop.credential.net/c9379b6c-3cbc-448a-819a-45df0e8fa7f4",
    skills: ["Creative Strategy", "Advertising"],
    category: "Business & Management",
  },
  {
    title: "Google Ads Display Certification",
    issuer: "Google Skillshop",
    date: "Issued Jun 2025 · Expired Jun 2026",
    credentialId: "150130236",
    credentialUrl: "https://skillshop.credential.net/912d0b72-e879-48f0-bd48-8faf67d30c65#acc.DB40MCaH",
    skills: ["Advertising", "Marketing Analytics"],
    category: "Business & Management",
  },
  {
    title: "Start and Improve Your Business",
    issuer: "TESDA",
    date: "Issued Jun 2025",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Business Development", "Entrepreneurship"],
    category: "Business & Management",
  },
  {
    title: "Managing Your Personal Finances",
    issuer: "TESDA",
    date: "Issued Jun 2020",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Finance", "Budgeting"],
    category: "Business & Management",
  },
  {
    title: "Automotive Battery Servicing",
    issuer: "TESDA",
    date: "Issued May 2020",
    credentialId: "N/A",
    credentialUrl: "https://www.linkedin.com/in/josiahlamuelrosell/details/certifications/",
    skills: ["Vehicle Maintenance"],
    category: "Business & Management",
  },
]

const ORDER: Category[] = ["Data & AI", "Development", "Networking, IoT & Security", "Project Management", "Business & Management"]

export function CertificationsSection() {
  return (
    <section id="certifications" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="04" kicker="Certifications" title={<>Always <em className="text-primary">learning.</em></>}>
          {certifications.length} credentials across data, development, networking, security and business.
        </SectionHeader>

        <div className="space-y-14">
          {ORDER.map((cat) => {
            const items = certifications.filter((c) => c.category === cat)
            return (
              <Reveal key={cat} className="grid gap-4 md:grid-cols-12">
                <h3 className="label md:col-span-3 md:pt-6">
                  {cat} <span className="text-primary">({items.length})</span>
                </h3>
                <ul className="border-t border-border md:col-span-9">
                  {items.map((c) => (
                    <li key={c.title} className="border-b border-border">
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-[1fr_auto] items-start gap-4 py-5 transition-colors hover:bg-secondary/40 md:px-3"
                      >
                        <span>
                          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="text-lg font-medium tracking-tight">{c.title}</span>
                            {c.badge && (
                              <span className="rounded-full border border-primary/40 px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-primary">
                                {c.badge}
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-sm text-muted-foreground">
                            {c.issuer} · {c.date}
                            {c.credentialId !== "N/A" && <span className="font-mono"> · ID {c.credentialId}</span>}
                          </span>
                          <span className="mt-2 block text-sm text-muted-foreground/80">{c.skills.join(" · ")}</span>
                        </span>
                        <ArrowUpRight
                          aria-label="View credential"
                          className="mt-1 size-5 text-muted-foreground transition-[transform,color] duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
