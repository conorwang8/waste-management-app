"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { WasteRecord } from "@/lib/types"

interface WasteByTypeChartProps {
  data: WasteRecord[]
}

export function WasteByTypeChart({ data }: WasteByTypeChartProps) {
  // Aggregate by waste type
  const aggregatedData = data.reduce(
    (acc, record) => {
      if (!acc[record.wasteType]) {
        acc[record.wasteType] = 0
      }
      acc[record.wasteType] += record.quantity
      return acc
    },
    {} as Record<string, number>,
  )

  const chartData = Object.entries(aggregatedData)
    .map(([type, quantity]) => ({
      type: type.charAt(0).toUpperCase() + type.slice(1),
      quantity: Math.round(quantity),
    }))
    .sort((a, b) => b.quantity - a.quantity)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Waste by Type</CardTitle>
        <CardDescription>Total waste generation by category</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            quantity: {
              label: "Quantity (kg)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="type" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="quantity" fill="var(--color-quantity)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
