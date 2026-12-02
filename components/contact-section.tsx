"use client"
import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { useToast, ToastContainer } from "@/components/ui/toast"
import { Reveal } from "@/components/section-header"
import { cn } from "@/lib/utils"

const EMAIL = "roselljosiahlamuel@gmail.com"

const contactLinks = [
  { label: "Phone", value: "+63 938 394 4834", href: "tel:+639383944834" },
  { label: "LinkedIn", value: "in/josiahlamuelrosell", href: "https://www.linkedin.com/in/josiahlamuelrosell/" },
  { label: "GitHub", value: "Josiah44123", href: "https://github.com/Josiah44123" },
  { label: "Résumé", value: "Download CV (PDF)", href: "/images/CV.pdf", download: "Josiah_Lamuel_Rosell_CV.pdf" },
]

const inputClass =
  "w-full rounded-md border border-border bg-transparent px-4 py-3 transition-colors placeholder:text-muted-foreground/60 hover:border-foreground/30 focus:border-primary focus:outline-none aria-[invalid=true]:border-destructive"

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState({ name: "", email: "", message: "" })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const { toasts, addToast, removeToast } = useToast()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      addToast("Couldn't copy — the address is " + EMAIL, "error", 4000)
    }
  }

  const validateForm = (values = formData) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

    return {
      name: values.name.trim() ? "" : "Please enter your name.",
      email: emailPattern.test(values.email.trim()) ? "" : "Please enter a valid email address.",
      message: values.message.trim() ? "" : "Please enter a message.",
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const nextFormData = { ...formData, [name]: value }
    const nextTouched = { ...touched, [name]: true }
    const nextErrors = validateForm(nextFormData)

    setFormData(nextFormData)
    setTouched(nextTouched)
    setSubmitted(false)
    setErrors({
      name: nextTouched.name ? nextErrors.name : "",
      email: nextTouched.email ? nextErrors.email : "",
      message: nextTouched.message ? nextErrors.message : "",
    })
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    if (Object.values(nextErrors).some(Boolean)) return

    addToast(`Thank you, ${formData.name.trim()}! I've received your message and will get back to you soon.`, "success", 5000)
    setFormData({ name: "", email: "", message: "" })
    setErrors({ name: "", email: "", message: "" })
    setTouched({ name: false, email: false, message: false })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl border-t border-border pt-6">
        <Reveal>
          <p className="label">
            <span className="text-primary">07</span> / Contact
          </p>
          <h2 className="mt-10 text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
            Let&apos;s build
            <br />
            <em className="font-serif font-normal tracking-[-0.02em] text-primary">something.</em>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground text-pretty">
            Always open to new opportunities, collaborations, or just a chat about technology and innovation.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group text-xl font-medium tracking-tight underline decoration-border decoration-2 underline-offset-8 transition-colors hover:decoration-primary sm:text-3xl"
            >
              {EMAIL}
            </a>
            <button
              onClick={copyEmail}
              className="press inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
              aria-live="polite"
            >
              {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <ul className="border-t border-border">
              {contactLinks.map((l) => {
                const external = l.href.startsWith("http")
                return (
                  <li key={l.label} className="border-b border-border">
                    <a
                      href={l.href}
                      download={l.download}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group grid grid-cols-[6rem_1fr_auto] items-center gap-4 py-4"
                    >
                      <span className="label">{l.label}</span>
                      <span className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1">
                        {l.value}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={80} className="md:col-span-6 md:col-start-7">
            <h3 className="label mb-6">Or leave a message</h3>
            <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@email.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-sm text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="What are you working on?"
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(inputClass, "resize-none")}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="text-sm text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="press group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
                >
                  Send message
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                {submitted && (
                  <p className="text-sm text-primary" role="status">
                    Message submitted ✓
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </section>
  )
}
