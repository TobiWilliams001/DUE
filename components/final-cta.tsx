import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-24 md:py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/30 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-primary/5 to-transparent" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />

      <div className="container relative px-4">
        <div className="mx-auto max-w-4xl text-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm px-4 py-1.5 text-sm mb-4">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="font-medium">Join hundreds of successful deal teams</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.1]">
            Take Control of Your Next Deal.
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-balance leading-relaxed max-w-2xl mx-auto">
            Stop wasting time and money in due diligence. Start closing{" "}
            <span className="font-semibold text-foreground">smarter, faster, and with full confidence</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4 sm:pt-6">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base px-10 h-12 sm:h-14 shadow-xl hover:shadow-2xl transition-all hover:scale-105"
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
              className="w-full sm:w-auto text-base px-10 h-12 sm:h-14 bg-background/50 backdrop-blur-sm hover:bg-background shadow-sm hover:shadow-md transition-all"
              asChild
            >
              <Link href="/#demo">Book a Demo</Link>
            </Button>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground pt-2">
            No credit card required • 14-day free trial • Cancel anytime
          </p>

          <div className="pt-8 sm:pt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>SOC 2 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>GDPR Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>99.9% Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
