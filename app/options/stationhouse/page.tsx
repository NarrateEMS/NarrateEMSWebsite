import type { Metadata } from "next"
import { Barlow_Condensed } from "next/font/google"
import { hero } from "@/app/redesign/content"
import { RunPreview } from "../_components/Previews"
import { Pricing } from "../_components/Pricing"
import { Anywhere, Contact, DemoActions, Founder, Photo, Questions, Security, SiteFooter, SiteNav, Squads, Testimonial, Workflow } from "../_components/Sections"

export const metadata: Metadata = { title: "Stationhouse Craft | NarrateEMS" }

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--os-station-display", display: "swap" })

export default function StationhousePage() {
  return <div className={`option-site os-station ${barlow.variable}`}>
    <SiteNav label="Stationhouse / No. 02" />
    <main className="os-wrap">
      <section className="os-hero">
        <Photo name="bags" eager caption="On shift / Gear ready for the next call" />
        <div className="os-hero-copy">
          <p className="os-meta">For the end of the shift</p>
          <h1>{hero.title}</h1>
          <p className="os-lede">{hero.description}</p>
          <DemoActions />
          <a className="os-text-link" href="#sample-run">Try a 30-second sample run ↓</a>
        </div>
      </section>
      <div className="os-station-story"><Founder /><Testimonial /></div>
      <section className="os-section os-run-section" id="sample-run">
        <div className="os-section-head"><p className="os-meta">Training run / 30 seconds</p><h2>Run it like you’d brief your partner.</h2><p>Play a fictional call and watch the narration become a chart.</p></div>
        <RunPreview />
      </section>
      <Workflow />
      <Anywhere />
      <Squads />
      <Pricing />
      <Security />
      <Photo name="trail" caption="Out on the road / Back between calls" />
      <Questions />
      <Contact />
    </main>
    <SiteFooter />
  </div>
}
