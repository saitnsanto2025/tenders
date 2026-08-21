"use client"

import { useState, useMemo } from "react"
import useSWR from "swr"
import { DashboardHeader } from "@/components/dashboard-header"
import { FilterBar } from "@/components/filter-bar"
import { IndustrySection } from "@/components/industry-section"
import { TenderDetailModal } from "@/components/tender-detail-modal"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle, RefreshCw, Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Tender, GroupedTenders } from "@/types/tender"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface TenderDashboardProps {
  onLogout?: () => void
}

export function TenderDashboard({ onLogout }: TenderDashboardProps = {}) {
  const { data: tenders, error, isLoading, isValidating, mutate } = useSWR<Tender[]>(
    "/api/tenders",
    fetcher,
    {
      refreshInterval: 60000, // Refresh every minute
      revalidateOnFocus: true,
    }
  )

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("all")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "expired">("all")
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const processedTenders = useMemo(() => {
    if (!tenders || !Array.isArray(tenders)) return []

    return tenders.map((tender) => ({
      ...tender,
      isExpired: new Date(tender.closingDate) < new Date(),
    }))
  }, [tenders])

  const filteredTenders = useMemo(() => {
    return processedTenders.filter((tender) => {
      const matchesSearch =
        searchQuery === "" ||
        tender.tenderTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tender.tenderRef?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tender.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tender.industryField?.toLowerCase().includes(searchQuery.toLowerCase())

      const isExpired = new Date(tender.closingDate) < new Date()
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && !isExpired) ||
        (statusFilter === "expired" && isExpired)

      const matchesIndustry =
        selectedIndustry === "all" || tender.industryField === selectedIndustry

      return matchesSearch && matchesStatus && matchesIndustry
    })
  }, [processedTenders, searchQuery, statusFilter, selectedIndustry])

  const groupedTenders = useMemo(() => {
    const groups: GroupedTenders = {}
    filteredTenders.forEach((tender) => {
      const field = tender.industryField || "Other"
      if (!groups[field]) {
        groups[field] = []
      }
      groups[field].push(tender)
    })

    // Sort each group: active tenders first, then by closing date
    Object.keys(groups).forEach((key) => {
      groups[key].sort((a, b) => {
        const aExpired = new Date(a.closingDate) < new Date()
        const bExpired = new Date(b.closingDate) < new Date()
        if (aExpired !== bExpired) return aExpired ? 1 : -1
        return new Date(a.closingDate).getTime() - new Date(b.closingDate).getTime()
      })
    })

    return groups
  }, [filteredTenders])

  const industries = useMemo(() => {
    if (!tenders || !Array.isArray(tenders)) return []
    const unique = [...new Set(tenders.map((t) => t.industryField || "Other"))]
    return unique.sort()
  }, [tenders])

  const stats = useMemo(() => {
    if (!tenders || !Array.isArray(tenders)) return { total: 0, active: 0, expired: 0 }
    const now = new Date()
    const active = tenders.filter((t) => new Date(t.closingDate) >= now).length
    return {
      total: tenders.length,
      active,
      expired: tenders.length - active,
    }
  }, [tenders])

  const handleTenderClick = (tender: Tender) => {
    setSelectedTender(tender)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedTender(null)
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader
          totalTenders={0}
          activeTenders={0}
          expiredTenders={0}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onRefresh={() => void mutate()}
          isRefreshing={isValidating}
          onLogout={onLogout}
        />
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="p-4 rounded-full bg-destructive/10 mb-4">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <h2 className="text-xl font-semibold mb-2 text-[oklch(0.25_0.05_250)]">
              Failed to Load Tenders
            </h2>
            <p className="text-muted-foreground mb-4 max-w-md">
              We couldn&apos;t fetch the tender data. Please check your connection and try
              again.
            </p>
            <Button
              onClick={() => mutate()}
              className="bg-[oklch(0.35_0.08_250)] hover:bg-[oklch(0.3_0.08_250)] text-[oklch(0.98_0.01_60)]"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        totalTenders={stats.total}
        activeTenders={stats.active}
        expiredTenders={stats.expired}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onRefresh={() => void mutate()}
        isRefreshing={isValidating}
        onLogout={onLogout}
      />

      <main className="container mx-auto px-4 py-6">
        <FilterBar
          industries={industries}
          selectedIndustry={selectedIndustry}
          onIndustryChange={setSelectedIndustry}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        {isLoading ? (
          <LoadingSkeleton />
        ) : Object.keys(groupedTenders).length === 0 ? (
          <EmptyState searchQuery={searchQuery} statusFilter={statusFilter} />
        ) : (
          Object.entries(groupedTenders).map(([industry, tenders]) => (
            <IndustrySection
              key={industry}
              industryField={industry}
              tenders={tenders}
              onTenderClick={handleTenderClick}
            />
          ))
        )}
      </main>

      <TenderDetailModal
        tender={selectedTender}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isExpired={
          selectedTender ? new Date(selectedTender.closingDate) < new Date() : false
        }
      />
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      {[1, 2, 3].map((section) => (
        <div key={section}>
          <div className="flex items-center gap-3 mb-4">
            <Skeleton className="h-10 w-10 rounded-lg" />
            <Skeleton className="h-7 w-48" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((card) => (
              <Skeleton key={card} className="h-32 rounded-lg" />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState({
  searchQuery,
  statusFilter,
}: {
  searchQuery: string
  statusFilter: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="p-4 rounded-full bg-muted mb-4">
        <Inbox className="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 className="text-xl font-semibold mb-2 text-[oklch(0.25_0.05_250)]">
        No Tenders Found
      </h2>
      <p className="text-muted-foreground max-w-md">
        {searchQuery || statusFilter !== "all"
          ? "No tenders match your current filters. Try adjusting your search or filter criteria."
          : "There are currently no tenders available. Check back later for new opportunities."}
      </p>
    </div>
  )
}
