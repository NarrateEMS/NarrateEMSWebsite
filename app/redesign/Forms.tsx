"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { LEGAL_DOCUMENTS } from "@/lib/agreement"
import { contact, links, type Plan } from "./content"

export function Modal({ children, label, onClose }: { children: ReactNode; label: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog ref={ref} className="os-modal" aria-label={label} onClose={onClose}>
      <form method="dialog" className="os-close"><button className="os-button" aria-label="Close dialog">×</button></form>
      {children}
    </dialog>
  )
}

export function DemoButton() {
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" className="os-button os-secondary" onClick={() => setOpen(true)}>Watch the demo <span aria-hidden>↗</span></button>
    {open && <Modal label="NarrateEMS product demo" onClose={() => setOpen(false)}>
      <iframe className="os-video" src={links.embed} title="NarrateEMS product demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      <a href={links.video}>Open on YouTube ↗</a>
    </Modal>}
  </>
}

export function Checkout({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [needsRep, setNeedsRep] = useState(false)
  const [pending, setPending] = useState<{ repEmail: string; agencyName: string } | null>(null)
  const solo = plan.id === "individual_monthly"

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const agencyName = String(form.get("agencyName") ?? "")
    const repEmail = String(form.get("repEmail") ?? "")
    setLoading(true)
    setError("")
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
          planType: plan.id,
          legalAccepted: form.has("legalAccepted"),
          ...(solo && { agencyName, serviceCode: form.get("serviceCode"), repEmail }),
        }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Failed to start checkout")
      if (data.status === "needs_rep") setNeedsRep(true)
      else if (data.status === "pending") setPending({ repEmail, agencyName })
      else if (data.url) window.location.href = data.url
      else throw new Error("Failed to start checkout")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const legal = LEGAL_DOCUMENTS.filter((doc) => solo || !doc.individualOnly)
  return <Modal label="Get started" onClose={onClose}>
    <p className="os-meta">Step 1 of 2: create your account</p>
    <h2>Get started.</h2>
    <p>{plan.name}, {plan.price} / {solo ? "month" : `year · ${plan.charts} charts`}</p>
    {pending ? <div className="os-form">
      <p>Your account is created. We emailed <strong>{pending.repEmail}</strong> to sign the agreement for <strong>{pending.agencyName}</strong>.</p>
      <p>You&apos;ll get an email once they sign. Then log in to finish payment. You won&apos;t be charged anything before that.</p>
      <Link className="os-button" href="/account">Go to my account</Link>
    </div> : <form className="os-form" onSubmit={submit}>
      <label>Email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label>
      <label>Password<input name="password" type="password" minLength={6} required placeholder="At least 6 characters" autoComplete="new-password" /></label>
      {solo && <>
        <label>EMS agency<input name="agencyName" maxLength={120} required placeholder="e.g. Kendall Park First Aid Squad" /></label>
        <label>EMS Charts service code
          <input name="serviceCode" pattern="[A-Za-z0-9]{2,32}" required placeholder="e.g. S2643" onChange={() => setNeedsRep(false)} />
          <small>The code in brackets in your chart header.</small>
        </label>
        {needsRep && <>
          <p>Your agency hasn&apos;t approved NarrateEMS yet. Enter your chief&apos;s or another authorized representative&apos;s email. We&apos;ll send them a free, one-minute agreement to sign. No payment until they do.</p>
          <label>Representative&apos;s email<input name="repEmail" type="email" required placeholder="chief@agency.org" /></label>
        </>}
      </>}
      <label className="os-check">
        <input type="checkbox" name="legalAccepted" required />
        <span>I agree to the {legal.map((doc, i) => <span key={doc.href}>
          <a href={doc.href} target="_blank" rel="noopener noreferrer">{doc.title}</a>{i < legal.length - 2 ? ", " : i === legal.length - 2 ? " and " : "."}
        </span>)}</span>
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="os-button" disabled={loading}>{loading ? "Processing…" : needsRep ? "Send to my agency →" : solo ? "Continue →" : "Continue to payment →"}</button>
    </form>}
  </Modal>
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus("sending")
    try {
      const response = await fetch(links.form, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!response.ok) throw new Error()
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }
  return <form className="os-form" onSubmit={submit}>
    <h3>Or send us a note</h3>
    <label>Name<input name="name" autoComplete="name" required /></label>
    <label>Email<input type="email" name="email" autoComplete="email" required /></label>
    <label>Squad / Department<input name="company" autoComplete="organization" required /></label>
    <label>{contact.prompt}<textarea name="message" rows={3} required /></label>
    <button className="os-button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message ↗"}</button>
    {status === "sent" && <p role="status">Thank you. We’ll be in touch.</p>}
    {status === "error" && <p role="alert">Something went wrong. Please try again.</p>}
  </form>
}
