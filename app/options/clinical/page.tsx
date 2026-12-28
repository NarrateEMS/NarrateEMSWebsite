import type { Metadata } from "next"
import { hero } from "@/app/redesign/content"
import { Comparison } from "../_components/Previews"
import { Pricing } from "../_components/Pricing"
import { Anywhere, Contact, DemoActions, Founder, Questions, Security, SiteFooter, SiteNav, Squads, Testimonial, TrustBar, Workflow } from "../_components/Sections"

export const metadata: Metadata = { title: "Clinical Clarity | NarrateEMS" }

export default function ClinicalPage() {
  return <div className="option-site os-clinical">
    <SiteNav label="Clinical Clarity / No. 03" />
    <main className="os-wrap">
      <section className="os-hero">
        <div className="os-hero-copy">
          <p className="os-meta">Voice documentation for EMS</p>
          <h1>Clear documentation. Less charting.</h1>
          <p className="os-lede">{hero.description}</p>
          <DemoActions />
        </div>
        <TrustBar />
        <Comparison />
      </section>
      <div className="os-clinical-bento"><Workflow /><Anywhere /><Testimonial /><Founder photo="bags" /></div>
      <Security />
      <Pricing segmented />
      <Squads />
      <Questions />
      <Contact />
    </main>
    <SiteFooter />
  </div>
}
