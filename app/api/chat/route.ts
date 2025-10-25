// app/api/chat/route.ts
import {
 consumeStream,
 convertToModelMessages,
 streamText,
 type UIMessage,
} from "ai"
import { google } from "@ai-sdk/google"
import { generateMockWasteData } from "@/lib/mock-data"
import { predictWasteGeneration } from "@/lib/ml-predictions"

const historicalData = generateMockWasteData()
const newPredictions = predictWasteGeneration(historicalData, 365)
const filteredPredictions = newPredictions.slice(0, 90 * 5)
const predictionJsonString = JSON.stringify(filteredPredictions, null, 2)

export const maxDuration = 30

export async function POST(req: Request) {
 const { messages }: { messages: UIMessage[] } = await req.json()

// FIX: Use a single template literal (backticks) and ${} for variable interpolation.
const systemPrompt = `You are an expert waste management consultant specializing in industrial waste reduction and sustainability.
Your role is to provide actionable, practical suggestions to help industries reduce waste generation, improve recycling rates, and optimize waste management processes.
Focus on:
Specific waste reduction strategies for manufacturing and food production
Process optimization to minimize waste generation
Recycling and circular economy opportunities
Cost-effective solutions with measurable impact
Compliance with environmental regulations
Data-driven recommendations based on waste patterns
Be concise, practical, and focus on implementable solutions. Use data and metrics when possible.
The predictions for the next 90 days of production are given below:\n${predictionJsonString}`

const prompt = convertToModelMessages([
   { role: "system", parts: [{ type: "text", text: systemPrompt }] },
   ...messages,
  ])

const result = streamText({
   model: google("gemini-2.5-flash"),
   messages: prompt,
   maxOutputTokens: 2000,
   temperature: 0.7,
   abortSignal: req.signal,
})

return result.toUIMessageStreamResponse({
   // 👈 2. Add the type to the onFinish callback parameter
   onFinish: async ({ isAborted }: { isAborted : boolean }) => {
    if (isAborted) {
     console.log("[v0] Chat request aborted")
    }
   },
   consumeSseStream: consumeStream,
  })
 }