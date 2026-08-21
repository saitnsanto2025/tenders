import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch("https://dhrx9wkc.rpcld.co/webhook/tenders", {
      cache: "no-store",
    })

    if (!response.ok) {
      throw new Error("Failed to fetch tenders")
    }

    const data = await response.json()
    console.log("[v0] Raw tender data received:", JSON.stringify(data, null, 2))
    
    // Handle different JSON structures
    // The API might return { tenders: [...] } or directly [...]
    let tenders = Array.isArray(data) ? data : data.tenders || data.data || data.results || []

    // Remove repeated webhook records while preserving genuinely distinct tenders.
    const seenTenders = new Set<string>()
    tenders = tenders.filter((tender: Record<string, unknown>) => {
      const key = [
        tender.id,
        tender.tenderRef,
        tender.tenderTitle,
        tender.closingDate,
      ]
        .map((value) => String(value ?? "").trim().toLowerCase())
        .join("::")

      if (seenTenders.has(key)) return false
      seenTenders.add(key)
      return true
    })
    
    console.log("[v0] Processed tenders array:", tenders.length, "items")
    if (tenders.length > 0) {
      console.log("[v0] First tender structure:", JSON.stringify(tenders[0], null, 2))
    }
    
    return NextResponse.json(tenders)
  } catch (error) {
    console.error("Error fetching tenders:", error)
    return NextResponse.json({ error: "Failed to fetch tenders" }, { status: 500 })
  }
}
