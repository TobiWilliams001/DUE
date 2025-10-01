import { Button } from "@/components/ui/button"
import { Database, FileText, Cloud, Workflow, Code } from "lucide-react"
import Link from "next/link"

const integrationCategories = [
  {
    icon: Database,
    title: "Financial & Accounting",
    tools: ["QuickBooks", "Xero", "Sage Intacct", "NetSuite"],
  },
  {
    icon: FileText,
    title: "Legal & Contracts",
    tools: ["DocuSign", "Adobe Sign", "ContractWorks", "Ironclad"],
  },
  {
    icon: Cloud,
    title: "File Storage & Collaboration",
    tools: ["Google Drive", "Dropbox", "OneDrive", "SharePoint"],
  },
  {
    icon: Workflow,
    title: "Deal Workflow & Productivity",
    tools: ["Slack", "Microsoft Teams", "Notion", "Plane.so"],
  },
  {
    icon: Code,
    title: "Custom & API",
    tools: ["Secure API", "Zapier", "Make", "Custom Connectors"],
  },
]

export function Integrations() {
  return (
    <section id="integrations" className="py-16 sm:py-20 md:py-28 lg:py-36">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center space-y-4 sm:space-y-5 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Works With the Tools You Already Use.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            From financials to contracts, Due Diligence Pro integrates with the operational software your teams already
            rely on — making due diligence seamless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 max-w-6xl mx-auto">
          {integrationCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="space-y-4 sm:space-y-5 p-6 sm:p-8 rounded-2xl border border-border bg-card hover:border-primary/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-base sm:text-lg leading-tight">{category.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {category.tools.map((tool, toolIndex) => (
                    <li key={toolIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                      {tool}
                    </li>
                  ))}
                </ul>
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
            <Link href="/#">See All Integrations →</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
