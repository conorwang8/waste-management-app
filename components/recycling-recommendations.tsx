"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Sparkles, TrendingUp, Award } from "lucide-react"

export function RecyclingRecommendations() {
  const recommendations = [
    {
      icon: Sparkles,
      title: "Switch to Composting",
      description:
        "Your organic waste volume is high. Switching to on-site composting could reduce costs by 40% and create valuable fertilizer for landscaping.",
      savings: "$1,200/month",
    },
    {
      icon: TrendingUp,
      title: "Increase Plastic Recycling",
      description:
        "Only 60% of your plastic waste is currently recycled. Implementing better sorting could increase this to 85% and generate additional revenue.",
      savings: "$800/month",
    },
    {
      icon: Award,
      title: "Vendor Consolidation",
      description:
        "Using a single vendor for plastic, metal, and glass recycling could qualify you for volume discounts of up to 20%.",
      savings: "$600/month",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Smart Recommendations</CardTitle>
        <CardDescription>AI-powered suggestions to optimize your recycling program</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((rec, index) => (
          <Alert key={index}>
            <rec.icon className="h-4 w-4" />
            <AlertDescription>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold">{rec.title}</div>
                  <div className="mt-1 text-sm">{rec.description}</div>
                </div>
                <div className="ml-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  Save {rec.savings}
                </div>
              </div>
            </AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  )
}
