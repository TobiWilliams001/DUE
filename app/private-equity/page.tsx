import { PersonaLayout } from "@/components/persona-layout"
import { Building2 } from "lucide-react"

export default function PrivateEquityPage() {
  return (
    <PersonaLayout
      heroLine="Scale your deal flow without sacrificing quality."
      subtext="When you're managing multiple deals, slow due diligence means missed opportunities and wasted capital."
      outcomes={[
        "Handle More Deals: Review multiple projects in parallel.",
        "Save Weeks: AI highlights risks instantly.",
        "Keep Standards High: Speed without cutting corners.",
      ]}
      testimonial={{
        quote:
          "We screened 5x more deals this quarter using Due Diligence Pro — and still caught every issue we cared about.",
        author: "PE Analyst, Germany",
      }}
      icon={<Building2 className="h-8 w-8 text-primary" />}
    />
  )
}
