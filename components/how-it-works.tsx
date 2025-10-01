import { Button } from "@/components/ui/button"
import { Upload, Brain, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const steps = [
  {
    icon: Upload,
    title: "Upload & Organize",
    description: "Centralize every file in one secure data room — permissions, audit trails, and compliance built in.",
  },
  {
    icon: Brain,
    title: "AI Review & Flag",
    description:
      "Our AI checks for completeness, correctness, and relevance. Instantly catch missing, inconsistent, or irrelevant docs before they derail your deal.",
  },
  {
    icon: CheckCircle2,
    title: "Resolve & Close Faster",
    description:
      "Save weeks of back-and-forth. Reduce legal spend. Eliminate surprises. Close deals with full confidence.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 md:py-28 lg:py-36">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            From documents to decisions — simplified.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center space-y-5 sm:space-y-6">
                  <div className="relative">
                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-lg">
                      <Icon className="h-10 w-10 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-lg">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">{step.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-balance max-w-sm">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/30 to-transparent" />
                )}
              </div>
            )
          })}
        </div>

        <div className="flex justify-center mt-12 sm:mt-16">
          <Button size="lg" className="shadow-lg hover:shadow-xl transition-all" asChild>
            <Link href="/#start">Try It on Your Deal</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
