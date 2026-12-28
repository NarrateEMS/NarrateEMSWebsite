import type { ReactNode } from "react"
import OptionSwitcher from "./_components/OptionSwitcher"
import "./options.css"

export default function OptionsLayout({ children }: { children: ReactNode }) {
  return <>{children}<OptionSwitcher /></>
}
