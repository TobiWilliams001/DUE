import { Button } from "@/components/ui/button"
import { Shield, Lock, FileCheck, Eye, Award } from "lucide-react"
import Link from "next/link"

const securityFeatures = [
  {
    icon: Lock,
    title: "End-to-end encryption",
    description: "In transit + at rest",
  },
  {
    icon: Shield,
    title: "Role-based access",
    description: "Granular permissions",
  },
  {
    icon: FileCheck,
    title: "Full audit trails",
    description: "Every document and user",
  },
  {
    icon: Eye,
    title: "Watermarking",
    description: "Secure document viewing",
  },
  {
    icon: Award,
    title: "GDPR & SOC 2",
    description: "Compliant hosting",
  },
]

export function Security() {
  return (
    <section id="security" className="py-16 sm:py-20 md:py-28 lg:py-36 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center space-y-4 sm:space-y-5 mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance">
            Enterprise-Grade Security. Peace of Mind for Every Deal.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            Your documents hold the future of your business. We protect them with the same security trusted by global
            M&A firms.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center space-y-3 sm:space-y-4 group">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 shadow-sm">
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base mb-1 sm:mb-1.5">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex justify-center mt-12 sm:mt-16">
          <Button
            variant="outline"
            size="lg"
            className="shadow-sm hover:shadow-md transition-all bg-transparent"
            asChild
          >
            <Link href="/#">Learn More About Security →</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
