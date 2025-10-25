"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Brain, Calendar, Recycle, PlusCircle, TrendingUp, Leaf, ArrowRight, Sparkles } from "lucide-react"

export default function HomePage() {
  const features = [
    {
      title: "Analytics Dashboard",
      description: "Comprehensive insights into waste generation patterns and trends",
      icon: BarChart3,
      href: "/dashboard",
      color: "text-chart-1",
    },
    {
      title: "Data Input",
      description: "Record waste and production data for accurate tracking",
      icon: PlusCircle,
      href: "/data-input",
      color: "text-chart-2",
    },
    {
      title: "Waste Predictions",
      description: "ML-powered forecasts for future waste generation",
      icon: Brain,
      href: "/predictions",
      color: "text-chart-3",
    },
    {
      title: "Collection Schedule",
      description: "Manage and optimize waste collection schedules",
      icon: Calendar,
      href: "/schedule",
      color: "text-chart-4",
    },
    {
      title: "Recycling Options",
      description: "Explore sustainable recycling methods and cost analysis",
      icon: Recycle,
      href: "/recycling",
      color: "text-accent",
    },
    {
      title: "Gemini AI Waste Advisor",
      description: "Get personalized suggestions to reduce waste and improve sustainability",
      icon: Sparkles,
      href: "/ai-advisor",
      color: "text-primary",
    },
  ]

  const stats = [
    { label: "Waste Tracked", value: "45.2 tons", icon: TrendingUp },
    { label: "CO₂ Reduced", value: "22.6 kg", icon: Leaf },
    { label: "Cost Savings", value: "$3,400", icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">WasteWise</h1>
              <p className="text-sm text-muted-foreground">Smart Waste Management Optimization Platform</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-4xl font-bold text-foreground">Optimize Your Waste Management</h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Leverage AI and machine learning to predict waste patterns, optimize collection schedules, and discover
              sustainable recycling solutions for your industrial operations.
            </p>
          </div>

          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                    <stat.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-6 text-2xl font-bold text-foreground">Platform Features</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`transition-shadow hover:shadow-lg ${
                  feature.title === "Gemini AI Waste Advisor"
                    ? "bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100"
                    : "bg-card"
                }`}
              >
                <CardHeader>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <feature.icon className={`h-5 w-5 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                  <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={feature.href}>
                    <Button className="w-full bg-transparent" variant="outline">
                      Open
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            WasteWise - Powered by Google Gemini AI for sustainable waste management
          </p>
        </div>
      </footer>
    </div>
  )
}
