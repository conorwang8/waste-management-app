"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { WasteType } from "@/lib/types"

interface WasteDataFormProps {
  onSubmit: (data: any) => void
}

export function WasteDataForm({ onSubmit }: WasteDataFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    wasteType: "organic" as WasteType,
    quantity: "",
    productionLevel: "",
    shift: "morning",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      quantity: Number.parseFloat(formData.quantity),
      productionLevel: Number.parseFloat(formData.productionLevel),
      date: new Date(formData.date),
    })
    // Reset form
    setFormData({
      date: new Date().toISOString().split("T")[0],
      wasteType: "organic",
      quantity: "",
      productionLevel: "",
      shift: "morning",
      notes: "",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Record Waste Data</CardTitle>
        <CardDescription>Enter daily waste generation and production information</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wasteType">Waste Type</Label>
              <Select
                value={formData.wasteType}
                onValueChange={(value) => setFormData({ ...formData, wasteType: value as WasteType })}
              >
                <SelectTrigger id="wasteType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="organic">Organic</SelectItem>
                  <SelectItem value="plastic">Plastic</SelectItem>
                  <SelectItem value="metal">Metal</SelectItem>
                  <SelectItem value="paper">Paper</SelectItem>
                  <SelectItem value="glass">Glass</SelectItem>
                  <SelectItem value="electronic">Electronic</SelectItem>
                  <SelectItem value="hazardous">Hazardous</SelectItem>
                  <SelectItem value="mixed">Mixed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity (kg)</Label>
              <Input
                id="quantity"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="productionLevel">Production Level (units)</Label>
              <Input
                id="productionLevel"
                type="number"
                placeholder="0"
                value={formData.productionLevel}
                onChange={(e) => setFormData({ ...formData, productionLevel: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="shift">Shift</Label>
              <Select value={formData.shift} onValueChange={(value) => setFormData({ ...formData, shift: value })}>
                <SelectTrigger id="shift">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning</SelectItem>
                  <SelectItem value="afternoon">Afternoon</SelectItem>
                  <SelectItem value="night">Night</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any additional observations or context..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Waste Record
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
