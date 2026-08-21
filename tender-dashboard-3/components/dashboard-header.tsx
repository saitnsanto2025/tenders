"use client"

import React from "react"

import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, FileText, CheckCircle, XCircle, LogOut, RefreshCw } from "lucide-react"

interface DashboardHeaderProps {
  totalTenders: number
  activeTenders: number
  expiredTenders: number
  searchQuery: string
  onSearchChange: (query: string) => void
  onRefresh?: () => void
  isRefreshing?: boolean
  onLogout?: () => void
}

export function DashboardHeader({
  totalTenders,
  activeTenders,
  expiredTenders,
  searchQuery,
  onSearchChange,
  onRefresh,
  isRefreshing = false,
  onLogout,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Nexus Automation Logo"
              width={180}
              height={60}
              className="h-12 w-auto"
              priority
            />
            <div className="hidden md:block h-10 w-px bg-border" />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-[oklch(0.25_0.05_250)]">
                Tender Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Live procurement opportunities
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tenders..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9 w-full sm:w-64 bg-background"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <StatBadge
                icon={<FileText className="h-3.5 w-3.5" />}
                label="Total"
                value={totalTenders}
                variant="default"
              />
              <StatBadge
                icon={<CheckCircle className="h-3.5 w-3.5" />}
                label="Active"
                value={activeTenders}
                variant="success"
              />
              <StatBadge
                icon={<XCircle className="h-3.5 w-3.5" />}
                label="Expired"
                value={expiredTenders}
                variant="destructive"
              />
              {onRefresh && (
                <Button
                  onClick={onRefresh}
                  variant="outline"
                  size="icon-sm"
                  disabled={isRefreshing}
                  aria-label="Refresh tenders"
                  title="Refresh tenders"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                </Button>
              )}
              {onLogout && (
                <Button
                  onClick={onLogout}
                  variant="outline"
                  size="sm"
                  className="border-destructive/30 text-destructive hover:bg-destructive/10 bg-transparent"
                >
                  <LogOut className="h-3.5 w-3.5 mr-1.5" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function StatBadge({
  icon,
  label,
  value,
  variant,
}: {
  icon: React.ReactNode
  label: string
  value: number
  variant: "default" | "success" | "destructive"
}) {
  const variants = {
    default: "bg-[oklch(0.35_0.08_250)]/10 text-[oklch(0.35_0.08_250)] border-[oklch(0.35_0.08_250)]/20",
    success: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    destructive: "bg-destructive/10 text-destructive border-destructive/20",
  }

  return (
    <Badge variant="outline" className={`px-3 py-1.5 ${variants[variant]}`}>
      <span className="flex items-center gap-1.5">
        {icon}
        <span className="font-medium">{value}</span>
        <span className="text-xs opacity-80">{label}</span>
      </span>
    </Badge>
  )
}
