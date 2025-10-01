import { PersonaLayout } from "@/components/persona-layout"
import { Scale } from "lucide-react"

export default function LegalTeamsPage() {
  return (
    <PersonaLayout
      heroLine="Automate the heavy lifting. Focus on high-value advisory."
      subtext="You don't get hired to check file types or chase missing tax returns. Clients want strategy — not admin delays."
      outcomes={[
        "Save Hours: Automate routine checks.",
        "Stay On Schedule: Keep deals moving without last-minute scrambles.",
        "Prove Value: Show clients you deliver efficiency and expertise.",
      ]}
      testimonial={{
        quote:
          "This tool reduced our back-and-forth with clients by half. We can now focus our hours on structuring deals, not chasing paperwork.",
        author: "M&A Lawyer, US",
      }}
      icon={<Scale className="h-8 w-8 text-primary" />}
    />
  )
}
