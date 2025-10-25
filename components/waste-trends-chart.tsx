"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { WasteRecord } from "@/lib/types"

interface WasteTrendsChartProps {
  data: WasteRecord[]
}

export function WasteTrendsChart({ data }: WasteTrendsChartProps) {
  // Aggregate data by date
  const aggregatedData = data.reduce(
    (acc, record) => {
      const dateKey = record.date.toISOString().split("T")[0]
      if (!acc[dateKey]) {
        acc[dateKey] = { date: dateKey, total: 0 }
      }
      acc[dateKey].total += record.quantity
      return acc
    },
    {} as Record<string, { date: string; total: number }>,
  )

  const chartData = Object.values(aggregatedData)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-30) // Last 30 days

  return (
    <Card>
      <CardHeader>
        <CardTitle>Waste Generation Trends</CardTitle>
        <CardDescription>Daily waste generation over the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            total: {
              label: "Total Waste (kg)",
              color: "hsl(var(--chart-1))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                }
                className="text-xs"
              />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="total"
                stroke="var(--color-total)"
                fill="var(--color-total)"
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
