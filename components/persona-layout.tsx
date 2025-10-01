import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

interface PersonaLayoutProps {
  heroLine: string
  subtext: string
  outcomes: string[]
  testimonial: {
    quote: string
    author: string
  }
  icon: ReactNode
}

export function PersonaLayout({ heroLine, subtext, outcomes, testimonial, icon }: PersonaLayoutProps) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <Link
                href="/"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
              >
                ← Back to all personas
              </Link>

              <div className="space-y-6">
                <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center">{icon}</div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">{heroLine}</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">{subtext}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Outcomes */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-12">Key Outcomes</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {outcomes.map((outcome, index) => (
                  <div key={index} className="space-y-3">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Check className="h-6 w-6 text-accent" />
                    </div>
                    <p className="text-lg leading-relaxed">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 md:py-32 bg-muted/30">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-8">How It Works</h2>
              <div className="flex flex-col md:flex-row items-center gap-4 text-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <span>Upload deal docs</span>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground rotate-90 md:rotate-0" />
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <span>AI flags risks</span>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground rotate-90 md:rotate-0" />
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    3
                  </div>
                  <span>Resolve & move forward</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="border-l-4 border-accent pl-6 space-y-4">
                <p className="text-xl md:text-2xl leading-relaxed italic">"{testimonial.quote}"</p>
                <p className="text-muted-foreground font-medium">— {testimonial.author}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-muted/30 to-background">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">Ready to transform your due diligence process?</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/#start">Start Free</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/#demo">Book Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
