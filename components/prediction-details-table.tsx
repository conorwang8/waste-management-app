"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { WastePrediction } from "@/lib/types"

interface PredictionDetailsTableProps {
  predictions: WastePrediction[]
}

export function PredictionDetailsTable({ predictions }: PredictionDetailsTableProps) {
  // Sort by date and waste type
  const sortedPredictions = [...predictions].sort((a, b) => {
    const dateDiff = a.date.getTime() - b.date.getTime()
    if (dateDiff !== 0) return dateDiff
    return a.wasteType.localeCompare(b.wasteType)
  })

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.85) return <Badge variant="default">High</Badge>
    if (confidence >= 0.7) return <Badge variant="secondary">Medium</Badge>
    return <Badge variant="outline">Low</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detailed Predictions</CardTitle>
        <CardDescription>Day-by-day waste generation forecasts with confidence levels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="max-h-[500px] overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Waste Type</TableHead>
                <TableHead className="text-right">Predicted (kg)</TableHead>
                <TableHead className="text-right">Confidence</TableHead>
                <TableHead>Key Factors</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedPredictions.map((pred, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    {pred.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </TableCell>
                  <TableCell className="capitalize">{pred.wasteType}</TableCell>
                  <TableCell className="text-right">{pred.predictedQuantity.toFixed(0)}</TableCell>
                  <TableCell className="text-right">{getConfidenceBadge(pred.confidence)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{pred.factors.slice(0, 2).join(", ")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
