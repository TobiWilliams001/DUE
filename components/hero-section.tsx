import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Play } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/3 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-grid-white/[0.015] bg-[size:80px_80px]" />

      <div className="container relative py-20 sm:py-24 md:py-32 lg:py-40 px-6 md:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 backdrop-blur-sm px-5 py-2 text-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-medium">AI-Powered Due Diligence Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]">
            Navigate due diligence with{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text text-transparent">
              clarity, speed, and control
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Other platforms give you a virtual data room. We give you that — plus{" "}
            <span className="font-semibold text-foreground">AI-powered due diligence</span> that spots risks instantly,
            saves weeks of wasted time, and cuts legal/financial costs by up to{" "}
            <span className="font-semibold text-foreground">40%</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base px-8 h-12 shadow-lg hover:shadow-xl transition-all"
              asChild
            >
              <Link href="/#start">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base px-8 h-12 group bg-transparent"
              asChild
            >
              <Link href="/#demo">
                <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Link>
            </Button>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground pt-2">
            No credit card required • 14-day free trial • Cancel anytime
          </p>

          <div className="pt-16 space-y-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              Trusted by deal teams at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14 opacity-50">
              {["Acme Corp", "TechVentures", "Capital Partners", "Global M&A"].map((company) => (
                <div key={company} className="text-sm font-semibold text-muted-foreground">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
