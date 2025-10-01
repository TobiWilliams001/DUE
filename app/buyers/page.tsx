import { PersonaLayout } from "@/components/persona-layout"
import { TrendingUp } from "lucide-react"

export default function BuyersPage() {
  return (
    <PersonaLayout
      heroLine="Spot due diligence risks before they sink your deal."
      subtext="You can't afford to waste months chasing documents, paying endless legal fees, or discovering red flags too late."
      outcomes={[
        "Save Time: AI reviews required docs so you don't.",
        "Close Faster: Flag issues early before they stall negotiations.",
        "Cut Costs: Slash legal and financial DD spend by automating the basics.",
      ]}
      testimonial={{
        quote:
          "I used to dread due diligence. Now I know within days if a deal is worth pursuing. I've cut review time by 40% and saved thousands in legal fees.",
        author: "Private Buyer, UK",
      }}
      icon={<TrendingUp className="h-8 w-8 text-primary" />}
    />
  )
}
