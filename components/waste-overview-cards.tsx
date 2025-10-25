"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingDown, TrendingUp, Trash2, Recycle, BarChart3 } from "lucide-react"
import type { WasteRecord } from "@/lib/types"

interface WasteOverviewCardsProps {
  data: WasteRecord[]
}

export function WasteOverviewCards({ data }: WasteOverviewCardsProps) {
  const totalWaste = data.reduce((sum, record) => sum + record.quantity, 0)
  const avgDaily = totalWaste / Math.max(1, new Set(data.map((r) => r.date.toDateString())).size)

  const last30Days = data.filter((r) => {
    const daysDiff = (Date.now() - r.date.getTime()) / (1000 * 60 * 60 * 24)
    return daysDiff <= 30
  })
  const prev30Days = data.filter((r) => {
    const daysDiff = (Date.now() - r.date.getTime()) / (1000 * 60 * 60 * 24)
    return daysDiff > 30 && daysDiff <= 60
  })

  const recentTotal = last30Days.reduce((sum, r) => sum + r.quantity, 0)
  const previousTotal = prev30Days.reduce((sum, r) => sum + r.quantity, 0)
  const trend = previousTotal > 0 ? ((recentTotal - previousTotal) / previousTotal) * 100 : 0

  const recyclableTypes = ["plastic", "metal", "paper", "glass"]
  const recyclableWaste = data
    .filter((r) => recyclableTypes.includes(r.wasteType))
    .reduce((sum, r) => sum + r.quantity, 0)
  const recyclablePercentage = totalWaste > 0 ? (recyclableWaste / totalWaste) * 100 : 0

  const stats = [
    {
      title: "Total Waste Generated",
      value: `${(totalWaste / 1000).toFixed(1)} tons`,
      icon: Trash2,
      description: "Last 6 months",
      color: "text-chart-1",
    },
    {
      title: "Daily Average",
      value: `${avgDaily.toFixed(0)} kg`,
      icon: BarChart3,
      description: "Per operating day",
      color: "text-chart-2",
    },
    {
      title: "Monthly Trend",
      value: `${trend > 0 ? "+" : ""}${trend.toFixed(1)}%`,
      icon: trend > 0 ? TrendingUp : TrendingDown,
      description: "vs previous month",
      color: trend > 0 ? "text-destructive" : "text-accent",
    },
    {
      title: "Recyclable Waste",
      value: `${recyclablePercentage.toFixed(0)}%`,
      icon: Recycle,
      description: "Of total waste",
      color: "text-accent",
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
