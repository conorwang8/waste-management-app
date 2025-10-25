"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { CollectionSchedule } from "@/lib/types"
import { Calendar, Clock } from "lucide-react"

interface ScheduleCalendarProps {
  schedules: CollectionSchedule[]
}

export function ScheduleCalendar({ schedules }: ScheduleCalendarProps) {
  // Sort schedules by next collection date
  const sortedSchedules = [...schedules].sort((a, b) => a.nextCollection.getTime() - b.nextCollection.getTime())

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-chart-1 text-primary-foreground"
      case "in-progress":
        return "bg-chart-4 text-primary-foreground"
      case "completed":
        return "bg-accent text-accent-foreground"
      case "delayed":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getDaysUntil = (date: Date) => {
    const now = new Date()
    const diff = date.getTime() - now.getTime()
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    if (days < 0) return "Overdue"
    if (days === 0) return "Today"
    if (days === 1) return "Tomorrow"
    return `In ${days} days`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Collection Schedule</CardTitle>
        <CardDescription>Upcoming waste collection dates and status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedSchedules.map((schedule) => (
            <div
              key={schedule.id}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <Calendar className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <div className="font-semibold capitalize text-foreground">{schedule.wasteType} Waste</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>
                      {schedule.nextCollection.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span>•</span>
                    <span className="capitalize">{schedule.frequency}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{schedule.estimatedVolume} kg</div>
                  <div className="text-xs text-muted-foreground">{getDaysUntil(schedule.nextCollection)}</div>
                </div>
                <Badge className={getStatusColor(schedule.status)} variant="secondary">
                  {schedule.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
