"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { RecyclingOption } from "@/lib/types"

interface RecyclingCostAnalysisProps {
  options: RecyclingOption[]
  wasteVolumes: Record<string, number>
}

export function RecyclingCostAnalysis({ options, wasteVolumes }: RecyclingCostAnalysisProps) {
  const costData = options.map((option) => {
    const volume = wasteVolumes[option.wasteType] || 0
    const monthlyCost = volume * option.costPerKg * 30 // Estimate monthly cost

    return {
      type: option.wasteType.charAt(0).toUpperCase() + option.wasteType.slice(1),
      cost: Math.round(monthlyCost),
      method: option.method,
    }
  })

  const totalMonthlyCost = costData.reduce((sum, item) => sum + item.cost, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recycling Cost Analysis</CardTitle>
        <CardDescription>Estimated monthly recycling costs by waste type</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 rounded-lg bg-muted p-4">
          <div className="text-sm text-muted-foreground">Total Monthly Cost</div>
          <div className="text-3xl font-bold text-foreground">${totalMonthlyCost.toLocaleString()}</div>
        </div>

        <ChartContainer
          config={{
            cost: {
              label: "Cost ($)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={costData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="type" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="cost" fill="var(--color-cost)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
