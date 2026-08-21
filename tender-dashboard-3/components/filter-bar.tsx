"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Filter, Grid, List } from "lucide-react"

interface FilterBarProps {
  industries: string[]
  selectedIndustry: string
  onIndustryChange: (industry: string) => void
  statusFilter: "all" | "active" | "expired"
  onStatusFilterChange: (status: "all" | "active" | "expired") => void
}

export function FilterBar({
  industries,
  selectedIndustry,
  onIndustryChange,
  statusFilter,
  onStatusFilterChange,
}: FilterBarProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[oklch(0.25_0.05_250)]">
            <Filter className="h-4 w-4" />
            <span className="font-medium text-sm">Filter by:</span>
          </div>
          <Tabs value={statusFilter} onValueChange={(v) => onStatusFilterChange(v as "all" | "active" | "expired")}>
            <TabsList className="bg-muted">
              <TabsTrigger value="all" className="text-xs sm:text-sm">All</TabsTrigger>
              <TabsTrigger value="active" className="text-xs sm:text-sm">Active</TabsTrigger>
              <TabsTrigger value="expired" className="text-xs sm:text-sm">Expired</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground mr-2">Industry:</span>
          <Button
            variant={selectedIndustry === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => onIndustryChange("all")}
            className={selectedIndustry === "all" ? "bg-[oklch(0.35_0.08_250)] hover:bg-[oklch(0.3_0.08_250)] text-[oklch(0.98_0.01_60)]" : ""}
          >
            All Industries
          </Button>
          {industries.slice(0, 5).map((industry) => (
            <Button
              key={industry}
              variant={selectedIndustry === industry ? "default" : "outline"}
              size="sm"
              onClick={() => onIndustryChange(industry)}
              className={selectedIndustry === industry ? "bg-[oklch(0.35_0.08_250)] hover:bg-[oklch(0.3_0.08_250)] text-[oklch(0.98_0.01_60)]" : ""}
            >
              {industry}
            </Button>
          ))}
          {industries.length > 5 && (
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              +{industries.length - 5} more
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
