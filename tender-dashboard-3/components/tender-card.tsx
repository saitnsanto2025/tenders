"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, AlertTriangle, Calendar } from "lucide-react"
import type { Tender } from "@/types/tender"

interface TenderCardProps {
  tender: Tender
  isExpired: boolean
  onClick: () => void
}

export function TenderCard({ tender, isExpired, onClick }: TenderCardProps) {
  const closingDate = new Date(tender.closingDate)
  const daysRemaining = Math.ceil(
    (closingDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  )

  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        isExpired
          ? "opacity-60 border-destructive/50 bg-destructive/5"
          : "hover:border-[oklch(0.65_0.12_60)]"
      }`}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold leading-tight line-clamp-2 text-[oklch(0.25_0.05_250)]">
            {tender.tenderTitle}
          </CardTitle>
          {isExpired ? (
            <Badge variant="destructive" className="shrink-0 flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Expired
            </Badge>
          ) : daysRemaining <= 7 ? (
            <Badge className="shrink-0 bg-amber-500 hover:bg-amber-600 text-foreground">
              {daysRemaining} days left
            </Badge>
          ) : (
            <Badge className="shrink-0 bg-[oklch(0.35_0.08_250)] hover:bg-[oklch(0.3_0.08_250)] text-[oklch(0.98_0.01_60)]">
              Active
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{closingDate.toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{isExpired ? "Closed" : `${daysRemaining}d remaining`}</span>
          </div>
        </div>
        {isExpired && (
          <div className="mt-3 flex items-center gap-2 text-destructive text-sm font-medium">
            <AlertTriangle className="h-4 w-4" />
            <span>This tender has been cancelled</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
