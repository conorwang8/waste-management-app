"use client"

import { useState, useEffect } from "react"
import { ScheduleStats } from "@/components/schedule-stats"
import { ScheduleCalendar } from "@/components/schedule-calendar"
import { ScheduleTimeline } from "@/components/schedule-timeline"
import { ScheduleOptimization } from "@/components/schedule-optimization"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Plus } from "lucide-react"
import Link from "next/link"
import { generateMockSchedules } from "@/lib/mock-data"
import type { CollectionSchedule } from "@/lib/types"

export default function SchedulePage() {
  const [schedules, setSchedules] = useState<CollectionSchedule[]>([])

  useEffect(() => {
    const mockSchedules = generateMockSchedules()
    setSchedules(mockSchedules)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Collection Schedule</h1>
                <p className="text-sm text-muted-foreground">Manage waste collection schedules and routes</p>
              </div>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Schedule
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <ScheduleStats schedules={schedules} />

          <div className="grid gap-6 lg:grid-cols-2">
            <ScheduleCalendar schedules={schedules} />
            <ScheduleTimeline schedules={schedules} />
          </div>

          <ScheduleOptimization schedules={schedules} />
        </div>
      </main>
    </div>
  )
}
