"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Calendar, Target, Brain } from "lucide-react"
import type { WastePrediction } from "@/lib/types"

interface PredictionOverviewProps {
  predictions: WastePrediction[]
  timeRange: number
}

export function PredictionOverview({ predictions, timeRange }: PredictionOverviewProps) {
  const totalPredicted = predictions.reduce((sum, p) => sum + p.predictedQuantity, 0)
  const avgConfidence =
    predictions.length > 0 ? predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length : 0
  const uniqueDays = new Set(predictions.map((p) => p.date.toDateString())).size
  const avgDaily = uniqueDays > 0 ? totalPredicted / uniqueDays : 0

  const getTimeRangeDescription = () => {
    if (timeRange === 30) return "Next 30 days"
    if (timeRange === 180) return "Next 6 months"
    if (timeRange === 365) return "Next year"
    return `Next ${timeRange} days`
  }

  const stats = [
    {
      title: "Total Predicted",
      value: `${(totalPredicted / 1000).toFixed(1)} tons`,
      icon: TrendingUp,
      description: getTimeRangeDescription(),
      color: "text-chart-1",
    },
    {
      title: "Daily Average",
      value: `${avgDaily.toFixed(0)} kg`,
      icon: Calendar,
      description: "Expected per day",
      color: "text-chart-2",
    },
    {
      title: "Model Confidence",
      value: `${(avgConfidence * 100).toFixed(0)}%`,
      icon: Brain,
      description: "Prediction accuracy",
      color: "text-chart-3",
    },
    {
      title: "Forecast Period",
      value: `${uniqueDays} days`,
      icon: Target,
      description: "Prediction window",
      color: "text-chart-4",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
