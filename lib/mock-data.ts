import type { WasteRecord, RecyclingOption, CollectionSchedule, Facility, WasteType } from "./types"

// Generate mock historical waste data
export function generateMockWasteData(): WasteRecord[] {
  const wasteTypes: WasteType[] = ["organic", "plastic", "metal", "paper", "glass"]
  const data: WasteRecord[] = []
  const startDate = new Date()
  startDate.setMonth(startDate.getMonth() - 6)

  for (let i = 0; i < 180; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)

    wasteTypes.forEach((type) => {
      const baseQuantity = type === "organic" ? 500 : type === "plastic" ? 300 : 200
      const seasonalFactor = Math.sin((i / 180) * Math.PI * 2) * 0.2 + 1
      const randomFactor = Math.random() * 0.3 + 0.85

      data.push({
        id: `waste-${i}-${type}`,
        date,
        wasteType: type,
        quantity: Math.round(baseQuantity * seasonalFactor * randomFactor),
        productionLevel: Math.round(1000 + Math.random() * 500),
        facilityId: "facility-1",
        shift: ["morning", "afternoon", "night"][Math.floor(Math.random() * 3)] as any,
      })
    })
  }

  return data
}

export const mockFacilities: Facility[] = [
  {
    id: "facility-1",
    name: "Main Production Facility",
    type: "manufacturing",
    location: "Industrial Park A",
    capacity: 50000,
    operatingDays: [1, 2, 3, 4, 5],
  },
  {
    id: "facility-2",
    name: "Food Processing Plant",
    type: "food-production",
    location: "District B",
    capacity: 30000,
    operatingDays: [0, 1, 2, 3, 4, 5, 6],
  },
]

export const mockRecyclingOptions: RecyclingOption[] = [
  {
    id: "rec-1",
    wasteType: "plastic",
    method: "Mechanical Recycling",
    costPerKg: 0.15,
    environmentalImpact: "low",
    description: "Shredding and melting plastic waste into new products",
    vendor: "EcoPlast Solutions",
  },
  {
    id: "rec-2",
    wasteType: "organic",
    method: "Composting",
    costPerKg: 0.05,
    environmentalImpact: "low",
    description: "Converting organic waste into nutrient-rich compost",
    vendor: "GreenCycle Composting",
  },
  {
    id: "rec-3",
    wasteType: "metal",
    method: "Smelting & Refining",
    costPerKg: 0.25,
    environmentalImpact: "medium",
    description: "Melting metal waste to recover raw materials",
    vendor: "MetalReclaim Inc",
  },
  {
    id: "rec-4",
    wasteType: "paper",
    method: "Pulping",
    costPerKg: 0.08,
    environmentalImpact: "low",
    description: "Breaking down paper into pulp for new paper products",
    vendor: "PaperLoop Recycling",
  },
  {
    id: "rec-5",
    wasteType: "glass",
    method: "Glass Crushing",
    costPerKg: 0.12,
    environmentalImpact: "low",
    description: "Crushing and melting glass for reuse",
    vendor: "ClearGlass Recyclers",
  },
]

export function generateMockSchedules(): CollectionSchedule[] {
  const wasteTypes: WasteType[] = ["organic", "plastic", "metal", "paper", "glass"]
  const now = new Date()

  return wasteTypes.map((type, index) => ({
    id: `schedule-${index}`,
    wasteType: type,
    frequency: type === "organic" ? "daily" : type === "plastic" ? "weekly" : "biweekly",
    nextCollection: new Date(now.getTime() + (index + 1) * 24 * 60 * 60 * 1000),
    estimatedVolume: Math.round(300 + Math.random() * 500),
    status: index % 3 === 0 ? "scheduled" : index % 3 === 1 ? "in-progress" : "completed",
  }))
}
