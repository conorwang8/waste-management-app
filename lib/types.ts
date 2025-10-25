// Core data types for waste management system

export type WasteType = "organic" | "plastic" | "metal" | "paper" | "glass" | "electronic" | "hazardous" | "mixed"

export type FacilityType =
  | "manufacturing"
  | "food-production"
  | "pharmaceutical"
  | "textile"
  | "automotive"
  | "electronics"

export interface WasteRecord {
  id: string
  date: Date
  wasteType: WasteType
  quantity: number // in kg
  productionLevel: number // units produced
  facilityId: string
  shift?: "morning" | "afternoon" | "night"
  notes?: string
}

export interface ProductionData {
  id: string
  date: Date
  facilityId: string
  unitsProduced: number
  operatingHours: number
  employeeCount: number
  processType?: string
}

export interface EnvironmentalFactor {
  id: string
  date: Date
  temperature?: number
  humidity?: number
  season: "spring" | "summer" | "fall" | "winter"
  economicIndex?: number
}

export interface WastePrediction {
  date: Date
  wasteType: WasteType
  predictedQuantity: number
  confidence: number // 0-1
  factors: string[]
}

export interface RecyclingOption {
  id: string
  wasteType: WasteType
  method: string
  costPerKg: number
  environmentalImpact: "low" | "medium" | "high"
  description: string
  vendor?: string
}

export interface CollectionSchedule {
  id: string
  wasteType: WasteType
  frequency: "daily" | "weekly" | "biweekly" | "monthly"
  nextCollection: Date
  estimatedVolume: number
  status: "scheduled" | "in-progress" | "completed" | "delayed"
}

export interface Facility {
  id: string
  name: string
  type: FacilityType
  location: string
  capacity: number
  operatingDays: number[]
}
