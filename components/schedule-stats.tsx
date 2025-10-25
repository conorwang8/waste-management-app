"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Package, Clock, CheckCircle2 } from "lucide-react"
import type { CollectionSchedule } from "@/lib/types"

interface ScheduleStatsProps {
  schedules: CollectionSchedule[]
}

export function ScheduleStats({ schedules }: ScheduleStatsProps) {
  const totalScheduled = schedules.filter((s) => s.status === "scheduled").length
  const inProgress = schedules.filter((s) => s.status === "in-progress").length
  const completed = schedules.filter((s) => s.status === "completed").length
  const totalVolume = schedules.reduce((sum, s) => sum + s.estimatedVolume, 0)

  const stats = [
    {
      title: "Scheduled Collections",
      value: totalScheduled,
      icon: Calendar,
      color: "text-chart-1",
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: Clock,
      color: "text-chart-4",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "text-accent",
    },
    {
      title: "Total Volume",
      value: `${(totalVolume / 1000).toFixed(1)}t`,
      icon: Package,
      color: "text-chart-2",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
