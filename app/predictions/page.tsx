"use client"

import { useState, useEffect } from "react"
import { PredictionOverview } from "@/components/prediction-overview"
import { PredictionChart } from "@/components/prediction-chart"
import { PredictionDetailsTable } from "@/components/prediction-details-table"
import { PredictionInsights } from "@/components/prediction-insights"
import { Button } from "@/components/ui/button"
import { ArrowLeft, RefreshCw } from "lucide-react"
import Link from "next/link"
import { generateMockWasteData } from "@/lib/mock-data"
import { predictWasteGeneration } from "@/lib/ml-predictions"
import type { WastePrediction } from "@/lib/types"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PredictionsPage() {
  const [allPredictions, setAllPredictions] = useState<WastePrediction[]>([])
  const [timeRange, setTimeRange] = useState<30 | 180 | 365>(30)
  const [loading, setLoading] = useState(false)

  const loadPredictions = () => {
    setLoading(true)
    // Simulate ML processing time
    setTimeout(() => {
      const historicalData = generateMockWasteData()
      const newPredictions = predictWasteGeneration(historicalData, 365)
      setAllPredictions(newPredictions)
      setLoading(false)
    }, 1500)
  }
  useEffect(() => {
    loadPredictions()
  }, [])

  const filteredPredictions = allPredictions.slice(0, timeRange * 5) // 5 waste types per day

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
                <h1 className="text-2xl font-bold text-foreground">Waste Predictions</h1>
                <p className="text-sm text-muted-foreground">ML-powered waste generation forecasts up to 1 year</p>
              </div>
            </div>
            <Button onClick={loadPredictions} disabled={loading} variant="outline">
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Regenerate
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Forecast Period</h2>
            <Tabs value={timeRange.toString()} onValueChange={(v) => setTimeRange(Number(v) as 30 | 180 | 365)}>
              <TabsList>
                <TabsTrigger value="30">30 Days</TabsTrigger>
                <TabsTrigger value="180">6 Months</TabsTrigger>
                <TabsTrigger value="365">1 Year</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <PredictionOverview predictions={filteredPredictions} timeRange={timeRange} />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PredictionChart predictions={filteredPredictions} timeRange={timeRange} />
            </div>
            <PredictionInsights predictions={filteredPredictions} />
          </div>

          <PredictionDetailsTable predictions={filteredPredictions} />
        </div>
      </main>
    </div>
  )
}
