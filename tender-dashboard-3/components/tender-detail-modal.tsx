"use client"

import React, { useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  Tag,
  FileText,
  MapPin,
  Mail,
  Phone,
  DollarSign,
  Building,
  AlertTriangle,
  Copy,
  Check,
} from "lucide-react"
import type { Tender } from "@/types/tender"

interface TenderDetailModalProps {
  tender: Tender | null
  isOpen: boolean
  onClose: () => void
  isExpired: boolean
}

export function TenderDetailModal({
  tender,
  isOpen,
  onClose,
  isExpired,
}: TenderDetailModalProps) {
  if (!tender) return null

  const closingDate = new Date(tender.closingDate)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <DialogHeader className="space-y-3">
          <div className="flex flex-col gap-3 pr-8">
            <DialogTitle className="text-2xl font-bold text-[oklch(0.25_0.05_250)] leading-snug break-words">
              {tender.tenderTitle}
            </DialogTitle>
            <div className="flex flex-wrap gap-2 items-start">
              {isExpired ? (
                <Badge variant="destructive" className="flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Expired & Cancelled</span>
                </Badge>
              ) : (
                <Badge className="bg-[oklch(0.35_0.08_250)] hover:bg-[oklch(0.3_0.08_250)] text-[oklch(0.98_0.01_60)]">
                  Active
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        {isExpired && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-destructive">Tender Expired</p>
              <p className="text-sm text-muted-foreground">
                This tender has passed its closing date and has been cancelled.
                Applications are no longer being accepted.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-8 py-6">
          <div className="space-y-6 border-b border-border pb-6">
            <DetailItem
              icon={<FileText className="h-4 w-4" />}
              label="Tender Reference"
              value={tender.tenderRef}
              copyable
            />
            <DetailItem
              icon={<Tag className="h-4 w-4" />}
              label="Category"
              value={tender.category}
            />
            <DetailItem
              icon={<Building className="h-4 w-4" />}
              label="Industry Field"
              value={tender.industryField}
            />
            <DetailItem
              icon={<Calendar className="h-4 w-4" />}
              label="Closing Date"
              value={closingDate.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              highlight={isExpired}
            />
          </div>

          {(tender.location || tender.value) && (
            <div className="space-y-6 border-b border-border pb-6">
              {tender.location && (
                <DetailItem
                  icon={<MapPin className="h-4 w-4" />}
                  label="Location"
                  value={tender.location}
                />
              )}
              {tender.value && (
                <DetailItem
                  icon={<DollarSign className="h-4 w-4" />}
                  label="Estimated Value"
                  value={tender.value}
                />
              )}
            </div>
          )}

          {tender.description && (
            <>
              <Separator />
              <div>
                <h4 className="font-semibold mb-2 text-[oklch(0.25_0.05_250)]">Description</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tender.description}
                </p>
              </div>
            </>
          )}

          {tender.requirements && (
            <>
              <Separator />
              <div>
                <h4 className="font-semibold mb-2 text-[oklch(0.25_0.05_250)]">Requirements</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tender.requirements}
                </p>
              </div>
            </>
          )}

          {(tender.contactEmail || tender.contactPhone) && (
            <>
              <Separator />
              <div>
                <h4 className="font-semibold mb-3 text-[oklch(0.25_0.05_250)]">Contact Information</h4>
                <div className="flex flex-col gap-2">
                  {tender.contactEmail && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <a
                        href={`mailto:${tender.contactEmail}`}
                        className="hover:text-[oklch(0.35_0.08_250)] transition-colors"
                      >
                        {tender.contactEmail}
                      </a>
                    </div>
                  )}
                  {tender.contactPhone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <a
                        href={`tel:${tender.contactPhone}`}
                        className="hover:text-[oklch(0.35_0.08_250)] transition-colors"
                      >
                        {tender.contactPhone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function DetailItem({
  icon,
  label,
  value,
  highlight = false,
  copyable = false,
}: {
  icon: React.ReactNode
  label: string
  value: string
  highlight?: boolean
  copyable?: boolean
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">{label}</p>
      <div className="flex items-start gap-3 pl-2">
        <div className="text-[oklch(0.65_0.12_60)] flex-shrink-0 mt-1">{icon}</div>
        <div className="flex-1 min-w-0">
          <p
            className={`font-bold text-base break-words leading-relaxed ${
              highlight ? "text-destructive" : "text-[oklch(0.25_0.05_250)]"
            }`}
          >
            {value}
          </p>
        </div>
        {copyable && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 flex-shrink-0"
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4 text-[oklch(0.65_0.12_60)] hover:text-[oklch(0.35_0.08_250)]" />
            )}
          </Button>
        )}
      </div>
    </div>
  )
}
