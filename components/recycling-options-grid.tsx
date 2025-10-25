"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Leaf, DollarSign, Building2 } from "lucide-react"
import type { RecyclingOption } from "@/lib/types"

interface RecyclingOptionsGridProps {
  options: RecyclingOption[]
}

export function RecyclingOptionsGrid({ options }: RecyclingOptionsGridProps) {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "low":
        return "bg-accent text-accent-foreground"
      case "medium":
        return "bg-chart-4 text-primary-foreground"
      case "high":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {options.map((option) => (
        <Card key={option.id} className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg capitalize">{option.wasteType}</CardTitle>
                <CardDescription className="mt-1">{option.method}</CardDescription>
              </div>
              <Badge className={getImpactColor(option.environmentalImpact)} variant="secondary">
                {option.environmentalImpact}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <p className="text-sm text-muted-foreground">{option.description}</p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground">
                  <span className="font-semibold">${option.costPerKg.toFixed(2)}</span> per kg
                </span>
              </div>

              {option.vendor && (
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{option.vendor}</span>
                </div>
              )}

              <div className="flex items-center gap-2 text-sm">
                <Leaf className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">
                  {option.environmentalImpact === "low" ? "Eco-friendly" : "Moderate impact"}
                </span>
              </div>
            </div>

            <Button className="w-full bg-transparent" variant="outline">
              View Details
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
