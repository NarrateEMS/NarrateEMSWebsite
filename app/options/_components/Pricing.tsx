"use client"

import { useState } from "react"
import { Checkout } from "@/app/redesign/Forms"
import { links, pricing, type Plan } from "@/app/redesign/content"

export function Pricing({ segmented = false }: { segmented?: boolean }) {
  const [audience, setAudience] = useState<"solo" | "squads">("solo")
  const [plan, setPlan] = useState<Plan | null>(null)

  return <section className="os-section os-pricing" id="pricing">
    <div className="os-section-head"><p className="os-meta">Membership / Pricing</p><h2>{pricing.title}</h2><p>{pricing.trial}</p></div>
    {segmented && <div className="os-segment" role="group" aria-label="Pricing audience">
      <button type="button" aria-pressed={audience === "solo"} onClick={() => setAudience("solo")}>Solo medics</button>
      <button type="button" aria-pressed={audience === "squads"} onClick={() => setAudience("squads")}>Squads</button>
    </div>}
    <div className="os-plans">
      {(!segmented || audience === "solo") && <article className="os-solo">
        <div><p className="os-meta">Solo medics · Billed monthly</p><h3>{pricing.solo.name}</h3></div>
        <p className="os-price"><strong>{pricing.solo.price}</strong> / month</p>
        <ul>{pricing.solo.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <button className="os-button" type="button" onClick={() => setPlan(pricing.solo)}>Start trial <span aria-hidden>↗</span></button>
      </article>}
      {(!segmented || audience === "squads") && <div className="os-squad-plans">
        <h3>Squads</h3><p>{pricing.squadNote}</p>
        <div className="os-plan-list">
          {pricing.squads.map(item => <article key={item.id}>
            <div><h4>{item.name}</h4><p>{item.blurb}</p>{"popular" in item && <p className="os-meta">Most chosen</p>}</div>
            <p className="os-price"><strong>{item.price}</strong> / year</p>
            <p>{item.charts} charts <small>+{item.overage} per extra</small></p>
            <button className="os-button os-secondary" type="button" aria-label={`Start trial: ${item.name}`} onClick={() => setPlan(item)}>Start trial</button>
          </article>)}
        </div>
      </div>}
    </div>
    <p className="os-pricing-note">Custom or county-wide? <a href={links.contact}>Talk to a medic.</a></p>
    {plan && <Checkout plan={plan} onClose={() => setPlan(null)} />}
  </section>
}
