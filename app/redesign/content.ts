export { STORE_URL, CALENDLY_URL } from "../home/shared"

export const links = {
  video: "https://www.youtube.com/watch?v=qvp9YXTCtZA",
  embed: "https://www.youtube.com/embed/qvp9YXTCtZA?autoplay=1&rel=0",
  contact: "mailto:narrateems@gmail.com",
  form: "https://formspree.io/f/xblynzkd",
  dictate: "/dictate",
  login: "/login",
  legal: [["/privacy-policy", "Privacy"], ["/terms-of-service", "Terms"], ["/sla", "SLA"]],
} as const

export const hero = {
  title: "The chart writes itself.",
  description: "Narrate the call on your phone or laptop. NarrateEMS writes your Zoll ePCR.",
  signoff: "By medics. For medics.",
}

export const example = {
  label: "Sample call · fictional patient",
  segments: [
    "Called for a fall at home.",
    "Adult male, alert and oriented times four, left wrist pain, no head strike.",
    "BP 138 over 84, pulse 88, respirations 16, SpO2 98 percent on room air.",
    "Splinted the left wrist, transported BLS, no change en route.",
  ],
  fields: [
    ["Chief complaint", "Left wrist pain after fall"],
    ["Mechanism", "Fall from standing"],
    ["Mental status", "Alert, oriented x4"],
    ["Head strike", "No"],
    ["Blood pressure", "138/84"],
    ["Pulse", "88"],
    ["Respirations", "16"],
    ["SpO₂", "98% room air"],
    ["Treatment", "Splint, left wrist"],
    ["Disposition", "Transported BLS"],
  ],
} as const

export const workflow = [
  ["Narrate from your phone.", "Talk it through in the rig, like briefing your partner. It lands on the laptop."],
  ["Fill the right fields.", "Medical-terminology-trained transcription puts each detail in its Zoll ePCR field."],
  ["Review, sign, submit.", "Fields land directly in Zoll, HIPAA encrypted. Minutes, not an hour of typing."],
] as const

export const mobile = {
  title: "Narrate anywhere.",
  body: "On scene, in the rig, back at quarters. Your phone is the mic. The chart waits on the laptop.",
  steps: ["Any phone browser. Nothing to install.", "Words show up live. Fix any before you save.", "Tap From phone in the extension. The chart fills."],
}

export const testimonial = {
  quote: "Saved me hours of documentation.",
  name: "Kendall Park First Aid Squad",
  location: "New Jersey EMS provider",
}

export const founder = {
  title: "We built it for ourselves first.",
  body: "Made in New Jersey by a team that lived the sixteen-hour shift.",
  experience: "6+ years of field experience on the team",
}

export const squad = {
  title: "Your whole squad on one screen.",
  body: "Less admin for you. Faster charting for your crew.",
  facts: [
    ["Everyone charts faster", "Each medic saves 1hr+ per shift."],
    ["Usage at a glance", "Real-time chart counts for your squad."],
    ["Invite or remove in a click", "One squad code. Resend or remove anytime."],
    ["One annual bill", "Chart bundles from 500 to 10,000+."],
  ],
}

export const pricing = {
  title: "Pay for charts. Not seats.",
  trial: "7-day free trial on every plan.",
  solo: { id: "individual_monthly", name: "Individual", price: "$29.99", features: ["Unlimited narrations", "Direct Zoll ePCR", "Chrome + mobile", "HIPAA, end-to-end encrypted", "Cancel any time"] },
  squadNote: "Billed annually. One bill, squad codes, admin controls.",
  squads: [
    { id: "pilot_annual", name: "Pilot", blurb: "Small crews", price: "$1,000", charts: "500", overage: "$2.50" },
    { id: "small_squad_annual", name: "Small Squad", blurb: "Volunteer + small services", price: "$3,000", charts: "2,000", overage: "$1.90", popular: true },
    { id: "large_squad_annual", name: "Large Squad", blurb: "City + county", price: "$6,000", charts: "5,000", overage: "$1.40" },
    { id: "high_volume_annual", name: "High Volume", blurb: "Regional + 911", price: "$10,000", charts: "10,000", overage: "$1.15" },
  ],
} as const

export type Plan = typeof pricing.solo | typeof pricing.squads[number]

export const security = {
  title: "Patient data is sacred.",
  intro: "Built by medics for the same patients we used to treat.",
  points: [
    ["Encrypted end to end.", "Recordings, transcripts and chart data, in transit and at rest."],
    ["HIPAA compliant.", "Built to HIPAA standards. We sign BAAs with squads and services."],
    ["Your charts. Your squad.", "Only you and your authorized squad can see your charts. Never sold. Never trained on."],
  ],
} as const

export const faqs = [
  ["Do I have to narrate during the call?", "No. Work the call, then narrate it after, like briefing your partner."],
  ["Does it work with my service's Zoll setup?", "Yes. The extension types into your open Zoll ePCR fields. No integration, no IT ticket."],
  ["Who can hear my recordings?", "Only you. Encrypted, kept on your account, never sold or used to train third-party models. Admins see usage counts."],
  ["What if I'm on my phone?", "Use it. Mobile browsers work too. Same account, same chart, phone or laptop."],
  ["How much faster is it really?", "Squads report 70% faster charting, under 10 seconds per chart page."],
  ["What happens during the free trial?", "7 days, full product. We take a card at checkout but only charge it on day 7, so cancel before then and pay nothing. Individuals check out once their agency signs our free BAA."],
  ["Can my whole squad use one account?", "No. Each medic owns their login and records. A squad code puts everyone on one annual bill."],
] as const

export const contact = {
  title: "Go home an hour earlier tonight.",
  body: "Narrate your next call on the way back. The chart is ready when you sit down.",
  prompt: "What does your charting workflow look like today?",
}

export const photos = {
  ambulance: { src: "/photos/ambulance-night-blur.jpg", alt: "An ambulance passing at night, motion-blurred" },
  bags: { src: "/photos/jump-bags.jpg", alt: "EMS jump bags and defibrillators" },
  trail: { src: "/photos/night-light-trail.jpg", alt: "Blue emergency light trail along a highway at night" },
  detail: { src: "/photos/light-trail-detail.jpg", alt: "Close-up of a blue emergency light streak on a dark road" },
}

export const photoCredits = "Photos: “Ambulance at night” by JumpV, CC BY 2.0, via Flickr. “Fontainebleau ambulance soir 2020-11-22 (2)” by Baidax, CC BY-SA 4.0, and “Bags of medical supplies and defibrillators” by Hillelfrei, CC BY-SA 4.0 (cropped), both via Wikimedia Commons."
