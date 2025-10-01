import { Button } from "@/components/ui/button"
import { Check, Sparkles, TrendingUp } from "lucide-react"
import Link from "next/link"

const competitors = [
  {
    name: "DealRoom",
    promise: "M&A diligence platform with doc collaboration & Q&A",
    weOffer: "Secure data room, collaboration threads, project tracking",
    advantage: "AI red-flag detection (L1–L3) → cuts weeks off reviews",
  },
  {
    name: "Caplinked",
    promise: "VDR & deal collaboration for PE, brokers, legal",
    weOffer: "Permissions, document management, asset sale tracking",
    advantage: "Auto-validation of required docs → less chasing",
  },
  {
    name: "iDeals VDR",
    promise: "Enterprise-grade secure VDR, compliance, Q&A",
    weOffer: "Secure file sharing, permissions, audit trails",
    advantage: "Risk analysis layer → no blind spots in DD",
  },
  {
    name: "Firmex",
    promise: "Widely used VDR for buy/sell M&A, compliance",
    weOffer: "Compliance, permission control, secure sharing",
    advantage: "AI review reduces legal/finance hours by ~40% → faster, cheaper DD",
  },
]

export function CompetitiveAdvantage() {
  return (
    <section className="py-16 sm:py-20 md:py-28 lg:py-36 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl text-center space-y-5 sm:space-y-6 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance leading-tight">
            Everything You Expect — Plus AI That Puts You in Control.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Most deal platforms stop at being secure data rooms. They help you store, share, and manage documents — but
            they don't reduce the stress, cost, and delays of due diligence itself.
          </p>
          <p className="text-base sm:text-lg leading-relaxed">
            Due Diligence Pro does everything you expect from leading platforms like{" "}
            <span className="font-semibold">DealRoom, iDeals, and Firmex</span> — and then goes further. With{" "}
            <span className="font-semibold text-primary">AI-powered checks</span> for completeness, correctness, and
            relevance, we help you catch risks faster, save weeks of back-and-forth, and close deals with confidence.
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5 max-w-6xl mx-auto">
          {competitors.map((competitor, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              <div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">{competitor.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{competitor.promise}</p>
              </div>
              <div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">{competitor.weOffer}</p>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-semibold leading-relaxed">{competitor.advantage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-20 space-y-8 sm:space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative bg-gradient-to-br from-card to-card/80 backdrop-blur-xl border-2 border-primary/30 rounded-3xl p-8 sm:p-10 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="h-6 w-6 text-primary mr-2" />
                  <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-br from-primary via-primary to-primary/70 bg-clip-text text-transparent">
                    40%
                  </div>
                </div>
                <div className="text-sm font-bold text-foreground uppercase tracking-wider">Cost Savings</div>
                <p className="text-xs text-muted-foreground mt-2">On legal & financial fees</p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative bg-gradient-to-br from-card to-card/80 backdrop-blur-xl border-2 border-primary/30 rounded-3xl p-8 sm:p-10 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="h-6 w-6 text-primary mr-2" />
                  <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-br from-primary via-primary to-primary/70 bg-clip-text text-transparent">
                    3-4
                  </div>
                </div>
                <div className="text-sm font-bold text-foreground uppercase tracking-wider">Weeks Saved</div>
                <p className="text-xs text-muted-foreground mt-2">In due diligence time</p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative bg-gradient-to-br from-card to-card/80 backdrop-blur-xl border-2 border-primary/30 rounded-3xl p-8 sm:p-10 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="h-6 w-6 text-primary mr-2" />
                  <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-br from-primary via-primary to-primary/70 bg-clip-text text-transparent">
                    95%
                  </div>
                </div>
                <div className="text-sm font-bold text-foreground uppercase tracking-wider">Fewer Surprises</div>
                <p className="text-xs text-muted-foreground mt-2">Risks caught early</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button size="lg" className="shadow-lg hover:shadow-xl transition-all" asChild>
              <Link href="/#start">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
