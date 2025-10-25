import type { WasteRecord, WastePrediction, WasteType } from "./types"

// Simulated ML prediction engine
export function predictWasteGeneration(historicalData: WasteRecord[], daysAhead = 7): WastePrediction[] {
  const predictions: WastePrediction[] = []
  const wasteTypes: WasteType[] = ["organic", "plastic", "metal", "paper", "glass"]

  wasteTypes.forEach((wasteType) => {
    // Filter historical data for this waste type
    const typeData = historicalData.filter((record) => record.wasteType === wasteType)

    if (typeData.length === 0) return

    // Calculate average and trend
    const recentData = typeData.slice(-30)
    const avgQuantity = recentData.reduce((sum, r) => sum + r.quantity, 0) / recentData.length

    // Simple trend calculation
    const firstHalf = recentData.slice(0, 15).reduce((sum, r) => sum + r.quantity, 0) / 15
    const secondHalf = recentData.slice(15).reduce((sum, r) => sum + r.quantity, 0) / 15
    const trend = (secondHalf - firstHalf) / firstHalf

    // Generate predictions for next N days
    for (let i = 1; i <= daysAhead; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)

      // Apply trend and add some variance
      const trendFactor = 1 + trend * (i / daysAhead)
      const seasonalFactor = 1 + Math.sin((date.getMonth() / 12) * Math.PI * 2) * 0.15
      const variance = 0.9 + Math.random() * 0.2

      const predictedQuantity = Math.round(avgQuantity * trendFactor * seasonalFactor * variance)

      predictions.push({
        date,
        wasteType,
        predictedQuantity,
        confidence: 0.75 + Math.random() * 0.2,
        factors: [
          "Historical trends",
          "Seasonal patterns",
          date.getDay() === 0 || date.getDay() === 6 ? "Weekend production" : "Weekday production",
        ],
      })
    }
  })

  return predictions.sort((a, b) => a.date.getTime() - b.date.getTime())
}

export function analyzeWastePatterns(data: WasteRecord[]) {
  const byType = data.reduce(
    (acc, record) => {
      if (!acc[record.wasteType]) {
        acc[record.wasteType] = []
      }
      acc[record.wasteType].push(record.quantity)
      return acc
    },
    {} as Record<string, number[]>,
  )

  const analysis = Object.entries(byType).map(([type, quantities]) => {
    const total = quantities.reduce((sum, q) => sum + q, 0)
    const avg = total / quantities.length
    const max = Math.max(...quantities)
    const min = Math.min(...quantities)

    return {
      wasteType: type as WasteType,
      totalGenerated: total,
      averageDaily: Math.round(avg),
      peak: max,
      minimum: min,
      trend:
        quantities.length > 1
          ? (((quantities[quantities.length - 1] - quantities[0]) / quantities[0]) * 100).toFixed(1)
          : "0",
    }
  })

  return analysis
}
