export interface Tender {
  id: string
  tenderTitle: string
  tenderRef: string
  category: string
  industryField: string
  closingDate: string
  description?: string
  location?: string
  value?: string
  contactEmail?: string
  contactPhone?: string
  requirements?: string
  publishedDate?: string
  status?: string
  [key: string]: unknown
}

export interface GroupedTenders {
  [industryField: string]: Tender[]
}
