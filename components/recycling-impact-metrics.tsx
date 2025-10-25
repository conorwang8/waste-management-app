"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Droplets, Zap, TreePine } from "lucide-react"

interface RecyclingImpactMetricsProps {
  totalRecycled: number
}

export function RecyclingImpactMetrics({ totalRecycled }: RecyclingImpactMetricsProps) {
  // Simplified environmental impact calculations
  const co2Saved = (totalRecycled * 0.5).toFixed(1) // kg CO2 per kg waste
  const waterSaved = (totalRecycled * 15).toFixed(0) // liters per kg
  const energySaved = (totalRecycled * 2.5).toFixed(0) // kWh per kg
  const treesSaved = Math.round(totalRecycled / 100) // 1 tree per 100kg

  const metrics = [
    {
      title: "CO₂ Emissions Reduced",
      value: `${co2Saved} kg`,
      icon: Leaf,
      color: "text-accent",
      description: "Carbon footprint reduction",
    },
    {
      title: "Water Conserved",
      value: `${waterSaved} L`,
      icon: Droplets,
      color: "text-chart-1",
      description: "Water usage saved",
    },
    {
      title: "Energy Saved",
      value: `${energySaved} kWh`,
      icon: Zap,
      color: "text-chart-4",
      description: "Electricity equivalent",
    },
    {
      title: "Trees Equivalent",
      value: treesSaved,
      icon: TreePine,
      color: "text-accent",
      description: "Trees planted equivalent",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <metric.icon className={`h-4 w-4 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metric.value}</div>
            <p className="text-xs text-muted-foreground">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
