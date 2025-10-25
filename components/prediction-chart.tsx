"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import type { WastePrediction } from "@/lib/types"

interface PredictionChartProps {
  predictions: WastePrediction[]
  timeRange: number
}

export function PredictionChart({ predictions, timeRange }: PredictionChartProps) {
  // Group predictions by date
  const groupedData = predictions.reduce(
    (acc, pred) => {
      const dateKey = pred.date.toISOString().split("T")[0]
      if (!acc[dateKey]) {
        acc[dateKey] = {
          date: dateKey,
          organic: 0,
          plastic: 0,
          metal: 0,
          paper: 0,
          glass: 0,
        }
      }
      acc[dateKey][pred.wasteType] = pred.predictedQuantity
      return acc
    },
    {} as Record<string, any>,
  )

  const chartData = Object.values(groupedData).sort((a, b) => a.date.localeCompare(b.date))

  const aggregatedData =
    timeRange >= 180
      ? chartData.reduce((acc: any[], item, index) => {
          const weekIndex = Math.floor(index / 7)
          if (!acc[weekIndex]) {
            acc[weekIndex] = {
              date: item.date,
              organic: 0,
              plastic: 0,
              metal: 0,
              paper: 0,
              glass: 0,
              count: 0,
            }
          }
          acc[weekIndex].organic += item.organic
          acc[weekIndex].plastic += item.plastic
          acc[weekIndex].metal += item.metal
          acc[weekIndex].paper += item.paper
          acc[weekIndex].glass += item.glass
          acc[weekIndex].count++
          return acc
        }, [])
      : chartData

  const finalData =
    timeRange >= 180
      ? aggregatedData.map((item) => ({
          date: item.date,
          organic: Math.round(item.organic / item.count),
          plastic: Math.round(item.plastic / item.count),
          metal: Math.round(item.metal / item.count),
          paper: Math.round(item.paper / item.count),
          glass: Math.round(item.glass / item.count),
        }))
      : chartData

  const formatDate = (value: string) => {
    const date = new Date(value)
    if (timeRange === 30) {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    } else if (timeRange === 180) {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    } else {
      return date.toLocaleDateString("en-US", { month: "short", year: "2-digit" })
    }
  }

  const getDescription = () => {
    if (timeRange === 30) return "ML-powered predictions for the next 30 days by waste type"
    if (timeRange === 180) return "ML-powered predictions for the next 6 months by waste type (weekly averages)"
    if (timeRange === 365) return "ML-powered predictions for the next year by waste type (weekly averages)"
    return `ML-powered predictions for the next ${timeRange} days by waste type`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Waste Prediction Forecast</CardTitle>
        <CardDescription>{getDescription()}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            organic: {
              label: "Organic",
              color: "#114709",
            },
            plastic: {
              label: "Plastic",
              color: "#0027b3",
            },
            metal: {
              label: "Metal",
              color: "#262626",
            },
            paper: {
              label: "Paper",
              color: "#e3cf1b",
            },
            glass: {
              label: "Glass",
              color: "#07ace3",
            },
          }}
          className="h-[400px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={finalData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" tickFormatter={formatDate} className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Line type="monotone" dataKey="organic" stroke="var(--color-organic)" strokeWidth={2} />
              <Line type="monotone" dataKey="plastic" stroke="var(--color-plastic)" strokeWidth={2} />
              <Line type="monotone" dataKey="metal" stroke="var(--color-metal)" strokeWidth={2} />
              <Line type="monotone" dataKey="paper" stroke="var(--color-paper)" strokeWidth={2} />
              <Line type="monotone" dataKey="glass" stroke="var(--color-glass)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
