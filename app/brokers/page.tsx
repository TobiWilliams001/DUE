import { PersonaLayout } from "@/components/persona-layout"
import { Handshake } from "lucide-react"

export default function BrokersPage() {
  return (
    <PersonaLayout
      heroLine="Streamline discovery. Maximize client trust and fees."
      subtext="Clients expect speed. Buyers demand accuracy. Without the right system, you're stuck in the middle, wasting time on document chasing."
      outcomes={[
        "Save Prep Time: Automate discovery and CIM prep.",
        "Win Trust: Keep sellers confident and engaged.",
        "Protect Margins: Close faster without burning hours.",
      ]}
      testimonial={{
        quote:
          "We shaved weeks off deal prep. Clients love the transparency, and we can close more mandates with less staff time.",
        author: "Broker, Canada",
      }}
      icon={<Handshake className="h-8 w-8 text-primary" />}
    />
  )
}
