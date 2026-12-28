import type { Metadata } from "next"
import { IBM_Plex_Mono } from "next/font/google"
import { hero } from "@/app/redesign/content"
import { InstrumentPreview } from "../_components/Previews"
import { Pricing } from "../_components/Pricing"
import { Anywhere, Contact, DemoActions, Founder, Questions, Security, SiteFooter, SiteNav, Squads, Testimonial, Workflow } from "../_components/Sections"

const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--os-mono", display: "swap" })

export const metadata: Metadata = { title: "Shift-Ready Utility | NarrateEMS" }

export default function UtilityPage() {
  return <div className={`option-site os-utility ${mono.variable}`}>
    <SiteNav label="Shift-Ready Utility / No. 04" />
    <main className="os-wrap">
      <section className="os-hero">
        <div className="os-hero-copy">
          <p className="os-meta">EMS WORKFLOW / POST-CALL</p>
          <h1>Narrate. Review. Sign.</h1>
          <p className="os-lede">{hero.description}</p>
          <DemoActions />
        </div>
        <InstrumentPreview />
      </section>
      <Workflow />
      <div className="os-utility-band"><Testimonial /><Founder photo="ambulance" /></div>
      <Anywhere />
      <Squads />
      <Pricing />
      <Security photo />
      <Questions />
      <Contact />
    </main>
    <SiteFooter />
  </div>
}
