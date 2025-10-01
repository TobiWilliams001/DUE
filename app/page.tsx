import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PersonaTiles } from "@/components/persona-tiles"
import { HowItWorks } from "@/components/how-it-works"
import { CompetitiveAdvantage } from "@/components/competitive-advantage"
import { Integrations } from "@/components/integrations"
import { Security } from "@/components/security"
import { FAQs } from "@/components/faqs"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <PersonaTiles />
        <HowItWorks />
        <CompetitiveAdvantage />
        <Integrations />
        <Security />
        <FAQs />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
