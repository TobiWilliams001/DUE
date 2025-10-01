import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const faqs = [
  {
    question: "How is Due Diligence Pro different from a traditional virtual data room (VDR)?",
    answer:
      "Traditional VDRs only store documents. We combine VDR functionality with AI-powered due diligence checks that flag missing, inconsistent, or irrelevant files — saving you weeks of review time.",
  },
  {
    question: "Can I invite my legal team, accountants, or brokers into the platform?",
    answer:
      "Yes. You can invite unlimited stakeholders with role-based permissions so everyone sees only what they need to.",
  },
  {
    question: "What if my documents are messy or incomplete?",
    answer:
      "That's where we shine. Our AI checks completeness and correctness, showing you exactly what's missing or inconsistent before buyers see it.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use enterprise-grade encryption, SOC 2-compliant servers, and granular access controls to keep your data safe.",
  },
  {
    question: "Do I need to be technical to use it?",
    answer: "Not at all. If you can upload to Dropbox or send an email attachment, you can use Due Diligence Pro.",
  },
]

export function FAQs() {
  return (
    <section className="py-16 sm:py-20 md:py-28 lg:py-36">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-center mb-12 sm:mb-16 leading-tight">
            Questions We Hear Most Often
          </h2>

          <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-2xl px-5 sm:px-6 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <AccordionTrigger className="text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base md:text-lg font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-4 sm:pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-12 sm:mt-16">
            <Button size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-all" asChild>
              <Link href="/#start">Start Free</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto shadow-sm hover:shadow-md transition-all bg-transparent"
              asChild
            >
              <Link href="/#demo">Book Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
