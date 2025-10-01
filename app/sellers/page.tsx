import { PersonaLayout } from "@/components/persona-layout"
import { Briefcase } from "lucide-react"

export default function SellersPage() {
  return (
    <PersonaLayout
      heroLine="Be due diligence ready. Prove your business is worth more."
      subtext="Buyers are looking for reasons to lower your valuation. Missing or messy documentation gives them leverage."
      outcomes={[
        "Build Trust: Show buyers you're prepared and professional.",
        "Reduce Stress: Avoid last-minute chaos.",
        "Sell Higher: Stronger offers with buyer-ready documents.",
      ]}
      testimonial={{
        quote:
          "I was terrified of due diligence. But when buyers saw everything in order, negotiations flipped in my favor — I sold above my asking price.",
        author: "Business Owner, UK",
      }}
      icon={<Briefcase className="h-8 w-8 text-primary" />}
    />
  )
}
