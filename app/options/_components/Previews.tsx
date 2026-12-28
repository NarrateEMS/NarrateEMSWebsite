"use client"

import { useEffect, useState } from "react"
import { example, workflow } from "@/app/redesign/content"

export function Chart({ count = example.fields.length }: { count?: number }) {
  return <dl className="os-field-list">
    {example.fields.map(([label, value], i) => <div key={label}>
      <dt>{label}</dt><dd>{i < count ? value : "—"}</dd>
    </div>)}
  </dl>
}

export function Comparison() {
  return <div className="os-comparison">
    <div className="os-transcript">
      <p className="os-meta">{example.label}</p>
      <h2>Spoken transcript</h2>
      <p>“{example.segments.join(" ")}”</p>
    </div>
    <div className="os-chart">
      <p className="os-meta">Zoll ePCR / CC–HPI</p>
      <h2>Chart fields</h2>
      <Chart />
    </div>
  </div>
}

const runDuration = 30

export function RunPreview() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const complete = seconds === runDuration
  const active = running && !complete

  useEffect(() => {
    if (!active) return
    const started = performance.now()
    const tick = (now: number) => {
      const elapsed = Math.floor((now - started) / 1000)
      setSeconds(Math.min(runDuration, elapsed))
      if (elapsed < runDuration) frame = requestAnimationFrame(tick)
    }
    let frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active])

  const spoken = seconds === 0 && !running ? 0 : Math.min(example.segments.length, Math.floor(seconds / 4) + 1)
  const filled = Math.floor(Math.max(0, seconds - 16) / (runDuration - 16) * example.fields.length)

  return <div className="os-run">
    <div className="os-run-control">
      <span className="os-meta">{example.label}</span>
      <progress value={seconds} max={runDuration} aria-label="Sample run progress" />
      <span className="os-meta">{seconds}s / {runDuration}s</span>
      <button className="os-button" type="button" onClick={() => {
        setSeconds(0)
        setRunning(!active)
      }}>{active ? "Reset preview" : complete ? "Replay 30-sec run" : "Play 30-sec run"}</button>
      {active && <button className="os-button os-secondary" type="button" onClick={() => setSeconds(runDuration)}>Show result</button>}
    </div>
    <p role="status" className="os-run-status">{complete ? "Sample chart ready to review." : active ? (seconds < 16 ? "Narrating the call…" : "Filling chart fields…") : "Ready when you are. No microphone needed."}</p>
    <div className="os-comparison">
      <div className="os-transcript"><h3>Spoken transcript</h3>
        <p>{spoken ? `“${example.segments.slice(0, spoken).join(" ")}”` : "Play the sample to start the narration."}</p>
      </div>
      <div className="os-chart"><h3>Zoll ePCR</h3><Chart count={filled} /></div>
    </div>
  </div>
}

export function InstrumentPreview() {
  const [step, setStep] = useState(0)
  const [night, setNight] = useState(false)
  return <section className={`os-instrument ${night ? "os-night" : ""}`} aria-label="Interactive run-to-chart example">
    <div className="os-instrument-head">
      <div><p className="os-meta">DEMO / RUN 001</p><small>Post-call · Fictional patient</small></div>
      <button type="button" className="os-button os-secondary" aria-pressed={night} onClick={() => setNight(!night)}>Night shift</button>
    </div>
    <div className="os-instrument-actions" role="group" aria-label="Chart preview stage">
      {["Narrate", "Map fields", "Review"].map((label, i) => <button type="button" key={label} className="os-button os-secondary" aria-pressed={step === i} onClick={() => setStep(i)}>0{i + 1} / {label}</button>)}
    </div>
    <div className="os-instrument-body">
      <div role="status">
        <p className="os-meta">{["00:00 / Transcript", "00:16 / ePCR Mapping", "00:30 / Ready to review"][step]}</p>
        <h3>{workflow[step][0]}</h3>
        <p>{step === 0 ? `“${example.segments.join(" ")}”` : workflow[step][1]}</p>
      </div>
      <Chart count={step === 0 ? 0 : step === 1 ? 5 : example.fields.length} />
    </div>
  </section>
}
