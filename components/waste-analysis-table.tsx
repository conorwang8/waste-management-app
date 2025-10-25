"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { analyzeWastePatterns } from "@/lib/ml-predictions"
import type { WasteRecord } from "@/lib/types"

interface WasteAnalysisTableProps {
  data: WasteRecord[]
}

export function WasteAnalysisTable({ data }: WasteAnalysisTableProps) {
  const analysis = analyzeWastePatterns(data)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Waste Analysis Summary</CardTitle>
        <CardDescription>Statistical breakdown by waste type</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Waste Type</TableHead>
              <TableHead className="text-right">Total (kg)</TableHead>
              <TableHead className="text-right">Daily Avg</TableHead>
              <TableHead className="text-right">Peak</TableHead>
              <TableHead className="text-right">Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {analysis.map((item) => (
              <TableRow key={item.wasteType}>
                <TableCell className="font-medium capitalize">{item.wasteType}</TableCell>
                <TableCell className="text-right">{item.totalGenerated.toLocaleString()}</TableCell>
                <TableCell className="text-right">{item.averageDaily}</TableCell>
                <TableCell className="text-right">{item.peak}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={Number.parseFloat(item.trend) > 0 ? "destructive" : "default"}>
                    {Number.parseFloat(item.trend) > 0 ? "+" : ""}
                    {item.trend}%
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
