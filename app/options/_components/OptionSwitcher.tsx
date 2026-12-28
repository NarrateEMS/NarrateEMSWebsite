"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { directions } from "../directions"

const destinations = [
  { href: "/options", label: "Overview", short: "Overview", number: "" },
  ...directions.map(({ slug, name, short, number }) => ({ href: `/options/${slug}`, label: name, short, number })),
  { href: "/", label: "Original homepage", short: "Original", number: "" },
]

export default function OptionSwitcher() {
  const pathname = usePathname()
  return <nav className="os-switcher" aria-label="Compare NarrateEMS homepage designs">
    {destinations.map(({ href, label, short, number }) => <Link
      key={href} href={href} aria-label={label} aria-current={pathname === href ? "page" : undefined}
    >{number && <span aria-hidden>{number}</span>}<span className={number ? "os-switcher-name" : undefined}>{short}</span></Link>)}
  </nav>
}
