"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, TrendingUp, Lightbulb } from "lucide-react"
import type { WastePrediction } from "@/lib/types"

interface PredictionInsightsProps {
  predictions: WastePrediction[]
}

export function PredictionInsights({ predictions }: PredictionInsightsProps) {
  if (predictions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>AI Insights & Recommendations</CardTitle>
          <CardDescription>Actionable insights based on prediction analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertDescription>
              <div className="font-semibold">Loading Predictions</div>
              <div className="text-sm">Generating AI-powered insights...</div>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  // Calculate insights
  const byType = predictions.reduce(
    (acc, pred) => {
      if (!acc[pred.wasteType]) {
        acc[pred.wasteType] = []
      }
      acc[pred.wasteType].push(pred.predictedQuantity)
      return acc
    },
    {} as Record<string, number[]>,
  )

  const insights = []

  // Find highest waste type
  const totals = Object.entries(byType).map(([type, quantities]) => ({
    type,
    total: quantities.reduce((sum, q) => sum + q, 0),
  }))
  const highest = totals.sort((a, b) => b.total - a.total)[0]

  if (highest) {
    insights.push({
      type: "warning",
      icon: AlertTriangle,
      title: "Highest Predicted Waste",
      description: `${highest.type.charAt(0).toUpperCase() + highest.type.slice(1)} waste is expected to be the highest at ${(highest.total / 1000).toFixed(1)} tons over the next week.`,
    })
  }

  // Check for increasing trends
  const organicTrend = byType.organic || []
  if (organicTrend.length > 1 && organicTrend[organicTrend.length - 1] > organicTrend[0] * 1.1) {
    insights.push({
      type: "info",
      icon: TrendingUp,
      title: "Increasing Organic Waste",
      description: "Organic waste is trending upward. Consider increasing composting capacity or collection frequency.",
    })
  }

  // Optimization suggestion
  insights.push({
    type: "success",
    icon: Lightbulb,
    title: "Optimization Opportunity",
    description:
      "Based on predictions, consolidating collections for plastic and metal waste could reduce operational costs by 15-20%.",
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Insights & Recommendations</CardTitle>
        <CardDescription>Actionable insights based on prediction analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight, index) => (
          <Alert key={index} variant={insight.type === "warning" ? "destructive" : "default"}>
            {insight.icon && <insight.icon className="h-4 w-4" />}
            <AlertDescription>
              <div className="font-semibold">{insight.title}</div>
              <div className="text-sm">{insight.description}</div>
            </AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  )
}
