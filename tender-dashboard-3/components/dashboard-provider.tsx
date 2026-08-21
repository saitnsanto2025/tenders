"use client"

import React, { useState, useEffect } from "react"
import { TenderDashboard } from "@/components/tender-dashboard"
import { LoginPage } from "@/components/login-page"

export function DashboardProvider() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already authenticated
    const authenticated = sessionStorage.getItem("tender_dashboard_authenticated") === "true"
    setIsAuthenticated(authenticated)
    setIsLoading(false)
  }, [])

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    sessionStorage.removeItem("tender_dashboard_authenticated")
    setIsAuthenticated(false)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "oklch(0.98 0.005 250)" }}>
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[oklch(0.88_0.02_250)] border-t-[oklch(0.35_0.08_250)] rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />
  }

  return <TenderDashboard onLogout={handleLogout} />
}
