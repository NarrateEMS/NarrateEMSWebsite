import type { Metadata } from "next"
import { Newsreader } from "next/font/google"
import { hero } from "@/app/redesign/content"
import { Comparison } from "../_components/Previews"
import { Pricing } from "../_components/Pricing"
import { Anywhere, Contact, DemoActions, Founder, Photo, Questions, Security, SiteFooter, SiteNav, Squads, Testimonial, Workflow } from "../_components/Sections"

const newsreader = Newsreader({ subsets: ["latin"], variable: "--os-display", display: "swap" })

export const metadata: Metadata = { title: "Editorial Field Journal | NarrateEMS" }

export default function EditorialPage() {
  return <div className={`option-site os-editorial ${newsreader.variable}`}>
    <SiteNav label="The Field Journal / No. 01" />
    <main className="os-wrap">
      <section className="os-hero">
        <div className="os-hero-copy">
          <p className="os-meta">Field Journal <span aria-hidden> / </span> After the call</p>
          <h1>{hero.title}</h1>
          <p className="os-lede">{hero.description}</p>
          <DemoActions />
        </div>
        <Comparison />
      </section>
      <div className="os-editorial-lead"><Testimonial /><Founder /></div>
      <div className="os-editorial-feature">
        <Photo name="ambulance" caption="01 / An ambulance on the move" />
        <Workflow />
      </div>
      <Anywhere />
      <Squads />
      <Pricing />
      <Security />
      <Questions />
      <Contact />
    </main>
    <SiteFooter />
  </div>
}
