import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Briefcase, Building2, FileCheck, Handshake, Scale, TrendingUp } from "lucide-react"
import Link from "next/link"

const personas = [
  {
    icon: TrendingUp,
    title: "Acquisition Entrepreneurs / Buyers",
    tagline: "Spot due diligence risks before they sink your deal.",
    href: "/buyers",
  },
  {
    icon: Scale,
    title: "Buy-Side Legal Teams / Advisors / CPAs",
    tagline: "Automate the heavy lifting. Focus on high-value advisory.",
    href: "/legal-teams",
  },
  {
    icon: Building2,
    title: "Private Equity & Family Office Analysts",
    tagline: "Scale your deal flow without sacrificing quality.",
    href: "/private-equity",
  },
  {
    icon: Briefcase,
    title: "Business Owners Preparing to Sell",
    tagline: "Be due diligence ready. Prove your business is worth more.",
    href: "/sellers",
  },
  {
    icon: Handshake,
    title: "Business Brokers & Exit Consultants",
    tagline: "Streamline discovery. Maximize client trust and fees.",
    href: "/brokers",
  },
  {
    icon: FileCheck,
    title: "Sell-Side Legal Teams / Deal Lawyers",
    tagline: "Take control of negotiations with bulletproof due diligence.",
    href: "/sell-side-legal",
  },
]

export function PersonaTiles() {
  return (
    <section className="py-20 sm:py-24 md:py-32 lg:py-40 bg-muted/20">
      <div className="container px-6 md:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center space-y-5 mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">Who are you?</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
            Due diligence slows everyone down. Click below to see how Due Diligence Pro helps you — whether you're
            buying, selling, advising, or brokering.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {personas.map((persona) => {
            const Icon = persona.icon
            return (
              <Link key={persona.href} href={persona.href} className="group">
                <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:border-primary/30 hover:-translate-y-1 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-8 space-y-5">
                    <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg leading-tight text-balance">{persona.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{persona.tagline}</p>
                    <div className="flex items-center text-sm font-semibold text-primary pt-2">
                      <span>Explore Your Page</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
