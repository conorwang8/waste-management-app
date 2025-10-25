"use client"

import { useState, useEffect } from "react"
import { RecyclingOptionsGrid } from "@/components/recycling-options-grid"
import { RecyclingCostAnalysis } from "@/components/recycling-cost-analysis"
import { RecyclingImpactMetrics } from "@/components/recycling-impact-metrics"
import { RecyclingRecommendations } from "@/components/recycling-recommendations"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download } from "lucide-react"
import Link from "next/link"
import { mockRecyclingOptions, generateMockWasteData } from "@/lib/mock-data"
import type { RecyclingOption } from "@/lib/types"

export default function RecyclingPage() {
  const [options, setOptions] = useState<RecyclingOption[]>([])
  const [wasteVolumes, setWasteVolumes] = useState<Record<string, number>>({})

  useEffect(() => {
    setOptions(mockRecyclingOptions)

    // Calculate average daily volumes from mock data
    const wasteData = generateMockWasteData()
    const volumes = wasteData.reduce(
      (acc, record) => {
        if (!acc[record.wasteType]) {
          acc[record.wasteType] = 0
        }
        acc[record.wasteType] += record.quantity
        return acc
      },
      {} as Record<string, number>,
    )

    // Convert to daily averages
    const days = 180
    const dailyVolumes = Object.entries(volumes).reduce(
      (acc, [type, total]) => {
        acc[type] = total / days
        return acc
      },
      {} as Record<string, number>,
    )

    setWasteVolumes(dailyVolumes)
  }, [])

  const totalRecycled = Object.values(wasteVolumes).reduce((sum, vol) => sum + vol, 0) * 30 // Monthly total

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Recycling Options</h1>
                <p className="text-sm text-muted-foreground">Explore sustainable waste management solutions</p>
              </div>
            </div>
            {/* <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button> */}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <RecyclingImpactMetrics totalRecycled={totalRecycled} />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RecyclingCostAnalysis options={options} wasteVolumes={wasteVolumes} />
            </div>
            <RecyclingRecommendations />
          </div>

          <RecyclingOptionsGrid options={options} />
        </div>
      </main>
    </div>
  )
}
