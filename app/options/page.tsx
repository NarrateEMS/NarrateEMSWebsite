import type { Metadata } from "next"
import Link from "next/link"
import { Wordmark } from "@/components/wordmark"
import { photos } from "@/app/redesign/content"
import { directions } from "./directions"

export const metadata: Metadata = { title: "Compare four homepage options | NarrateEMS" }

export default function OptionsPage() {
  return <div className="os-gallery">
    <header className="os-wrap"><Wordmark href="/" size="sm" /><p>Homepage design review</p></header>
    <main className="os-wrap">
      <div className="os-gallery-intro">
        <p className="os-meta">NarrateEMS / Design study</p>
        <h1>Four ways to tell the same story.</h1>
        <p>Browse four live homepage concepts for NarrateEMS. Try the chart previews, compare the pricing sections, and use the switcher to go back to the original whenever you like.</p>
      </div>
      <ul className="os-gallery-grid">
        {directions.map(({ slug, number, name, summary }) => <li key={slug}>
          <Link href={`/options/${slug}`} className="os-gallery-card">
            <div className={`os-cover os-cover-${slug}`} aria-hidden>
              <span>{number} / NARRATEEMS</span>
              {slug === "stationhouse" && <img src={photos.bags.src} alt="" />}
              <strong>{name}</strong>
              <i /><i /><i />
            </div>
            <div className="os-gallery-card-copy"><div><h2>{name}</h2><p>{summary}</p></div><span aria-hidden>↗</span></div>
          </Link>
        </li>)}
      </ul>
      <Link className="os-gallery-original" href="/"><span><strong>Original homepage</strong><br />The current site, unchanged, for comparison.</span><span aria-hidden>↗</span></Link>
    </main>
  </div>
}
