"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ProductionDataFormProps {
  onSubmit: (data: any) => void
}

export function ProductionDataForm({ onSubmit }: ProductionDataFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    unitsProduced: "",
    operatingHours: "",
    employeeCount: "",
    processType: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      unitsProduced: Number.parseFloat(formData.unitsProduced),
      operatingHours: Number.parseFloat(formData.operatingHours),
      employeeCount: Number.parseInt(formData.employeeCount),
      date: new Date(formData.date),
    })
    // Reset form
    setFormData({
      date: new Date().toISOString().split("T")[0],
      unitsProduced: "",
      operatingHours: "",
      employeeCount: "",
      processType: "",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Record Production Data</CardTitle>
        <CardDescription>Track daily production metrics for waste correlation analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="prod-date">Date</Label>
              <Input
                id="prod-date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unitsProduced">Units Produced</Label>
              <Input
                id="unitsProduced"
                type="number"
                placeholder="0"
                value={formData.unitsProduced}
                onChange={(e) => setFormData({ ...formData, unitsProduced: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="operatingHours">Operating Hours</Label>
              <Input
                id="operatingHours"
                type="number"
                step="0.5"
                placeholder="0.0"
                value={formData.operatingHours}
                onChange={(e) => setFormData({ ...formData, operatingHours: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="employeeCount">Employee Count</Label>
              <Input
                id="employeeCount"
                type="number"
                placeholder="0"
                value={formData.employeeCount}
                onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="processType">Process Type (Optional)</Label>
              <Input
                id="processType"
                type="text"
                placeholder="e.g., Assembly, Packaging, Processing"
                value={formData.processType}
                onChange={(e) => setFormData({ ...formData, processType: e.target.value })}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Submit Production Record
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
