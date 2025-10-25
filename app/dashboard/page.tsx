"use client"

import { useState, useEffect } from "react"
import { WasteOverviewCards } from "@/components/waste-overview-cards"
import { WasteTrendsChart } from "@/components/waste-trends-chart"
import { WasteByTypeChart } from "@/components/waste-by-type-chart"
import { WasteAnalysisTable } from "@/components/waste-analysis-table"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { generateMockWasteData } from "@/lib/mock-data"
import type { WasteRecord } from "@/lib/types"

export default function DashboardPage() {
  const [wasteData, setWasteData] = useState<WasteRecord[]>([])

  useEffect(() => {
    // Load mock data
    const data = generateMockWasteData()
    setWasteData(data)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-sm text-muted-foreground">Comprehensive waste generation insights</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <WasteOverviewCards data={wasteData} />

          <div className="grid gap-6 lg:grid-cols-2">
            <WasteTrendsChart data={wasteData} />
            <WasteByTypeChart data={wasteData} />
          </div>

          <WasteAnalysisTable data={wasteData} />
        </div>
      </main>
    </div>
  )
}
