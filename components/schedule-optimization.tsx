"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Lightbulb, TrendingDown, Truck } from "lucide-react"
import type { CollectionSchedule } from "@/lib/types"

interface ScheduleOptimizationProps {
  schedules: CollectionSchedule[]
}

export function ScheduleOptimization({ schedules }: ScheduleOptimizationProps) {
  const suggestions = [
    {
      icon: Truck,
      title: "Route Optimization",
      description:
        "Consolidate plastic and metal collections on the same day to reduce transportation costs by approximately 25%.",
      impact: "High",
    },
    {
      icon: TrendingDown,
      title: "Frequency Adjustment",
      description:
        "Based on historical data, paper waste collection can be reduced from weekly to biweekly, saving 8 trips per month.",
      impact: "Medium",
    },
    {
      icon: Lightbulb,
      title: "Capacity Planning",
      description:
        "Organic waste volumes are approaching container capacity. Consider adding an extra collection day or increasing container size.",
      impact: "High",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Schedule Optimization</CardTitle>
        <CardDescription>AI-powered recommendations to improve efficiency</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <Alert key={index}>
            <suggestion.icon className="h-4 w-4" />
            <AlertDescription>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold">{suggestion.title}</div>
                  <div className="mt-1 text-sm">{suggestion.description}</div>
                </div>
                <div
                  className={`ml-4 rounded-full px-2 py-1 text-xs font-medium ${
                    suggestion.impact === "High"
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {suggestion.impact}
                </div>
              </div>
            </AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  )
}
