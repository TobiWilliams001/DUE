import { PersonaLayout } from "@/components/persona-layout"
import { FileCheck } from "lucide-react"

export default function SellSideLegalPage() {
  return (
    <PersonaLayout
      heroLine="Take control of negotiations with bulletproof due diligence."
      subtext="When documents are inconsistent or incomplete, your client looks weak — and buyers exploit it."
      outcomes={[
        "Save Hours: Automate repetitive doc prep.",
        "Lower Client Stress: Eliminate last-minute surprises.",
        "Strengthen Leverage: Negotiate from a position of compliance.",
      ]}
      testimonial={{
        quote:
          "With Due Diligence Pro, our clients come to the table prepared. Negotiations are faster and always in our favor.",
        author: "Corporate Lawyer, US",
      }}
      icon={<FileCheck className="h-8 w-8 text-primary" />}
    />
  )
}
