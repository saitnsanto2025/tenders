"use client"

import { TenderCard } from "@/components/tender-card"
import { Badge } from "@/components/ui/badge"
import { Building2 } from "lucide-react"
import type { Tender } from "@/types/tender"

interface IndustrySectionProps {
  industryField: string
  tenders: Tender[]
  onTenderClick: (tender: Tender) => void
}

export function IndustrySection({
  industryField,
  tenders,
  onTenderClick,
}: IndustrySectionProps) {
  const activeTenders = tenders.filter(
    (t) => new Date(t.closingDate) >= new Date()
  ).length
  const expiredTenders = tenders.length - activeTenders

  return (
    <section className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-[oklch(0.35_0.08_250)] text-[oklch(0.98_0.01_60)]">
          <Building2 className="h-5 w-5" />
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-xl font-bold text-[oklch(0.25_0.05_250)]">
            {industryField}
          </h2>
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-[oklch(0.35_0.08_250)]/10 text-[oklch(0.35_0.08_250)]">
              {activeTenders} Active
            </Badge>
            {expiredTenders > 0 && (
              <Badge variant="outline" className="border-destructive/50 text-destructive">
                {expiredTenders} Expired
              </Badge>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tenders.map((tender, index) => {
          const isExpired = new Date(tender.closingDate) < new Date()
          const tenderKey = [
            tender.id,
            tender.tenderRef,
            tender.tenderTitle,
            tender.closingDate,
            index,
          ]
            .filter(Boolean)
            .join("::")

          return (
            <TenderCard
              key={tenderKey}
              tender={tender}
              isExpired={isExpired}
              onClick={() => onTenderClick(tender)}
            />
          )
        })}
      </div>
    </section>
  )
}
