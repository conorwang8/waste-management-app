"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { CollectionSchedule } from "@/lib/types"

interface ScheduleTimelineProps {
  schedules: CollectionSchedule[]
}

export function ScheduleTimeline({ schedules }: ScheduleTimelineProps) {
  // Get next 14 days
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return date
  })

  const getSchedulesForDay = (date: Date) => {
    return schedules.filter((s) => {
      const scheduleDate = new Date(s.nextCollection)
      return scheduleDate.toDateString() === date.toDateString()
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>14-Day Timeline</CardTitle>
        <CardDescription>Visual overview of upcoming collections</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {days.map((day, index) => {
            const daySchedules = getSchedulesForDay(day)
            const isToday = day.toDateString() === new Date().toDateString()

            return (
              <div
                key={index}
                className={`flex items-center gap-4 rounded-lg border p-3 ${
                  isToday ? "border-primary bg-primary/5" : "border-border bg-card"
                }`}
              >
                <div className="w-24 text-sm">
                  <div className={`font-medium ${isToday ? "text-primary" : "text-foreground"}`}>
                    {day.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {day.toLocaleDateString("en-US", { weekday: "short" })}
                  </div>
                </div>
                <div className="flex flex-1 flex-wrap gap-2">
                  {daySchedules.length > 0 ? (
                    daySchedules.map((schedule) => (
                      <div
                        key={schedule.id}
                        className="rounded-md bg-accent px-3 py-1 text-xs font-medium capitalize text-accent-foreground"
                      >
                        {schedule.wasteType}
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">No collections</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
