"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sparkles, Send, Loader2 } from "lucide-react"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"


const suggestedQuestions = [
  "How can I reduce plastic waste in my manufacturing process?",
  "What are the best practices for food waste management?",
  "How can I improve my recycling rates?",
  "What waste reduction strategies have the highest ROI?",
  "How can I implement a circular economy approach?",
]

export default function AIAdvisorPage() {
  const [inputValue, setInputValue] = useState("")

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || status === "streaming") return

    sendMessage({ text: inputValue })
    setInputValue("")
  }

  const handleSuggestedQuestion = (question: string) => {
    if (status === "streaming") return
    sendMessage({ text: question })
  }

  return (
    <div className="min-h-screen bg-background bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground" style={{display:"flex", alignContent:"center", alignItems:"center"}}><Sparkles className="w-8 h-8 text-primary" />&nbsp;Gemini AI Waste Advisor</h1>
                <p className="text-sm text-muted-foreground">Get personalized suggestions to optimize your waste management and reduce environmental impact</p>
              </div>
            </div>
          </div>
        </header>
      <div className="container py-8 mx-auto max-w-4xl">
        <Card className="flex flex-col h-[600px]">
          <CardHeader>
            <CardTitle style={{display:"flex", alignContent:"center", alignItems:"center"}}>Chat with AI Advisor Powered By Google Gemini&nbsp;<img src="./geminilogo.png" alt="Gemini" style={{maxHeight:"20px"}} /></CardTitle>
            <CardDescription>
              Ask questions about waste reduction strategies, recycling options, and process optimization
            </CardDescription>
          </CardHeader>

          <CardContent className="flex overflow-hidden flex-col flex-1">
            <ScrollArea className="flex-1 pr-4 mb-4" style={{overflowY:"auto"}}>
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Start a conversation by asking a question or try one of these:
                  </p>
                  <div className="grid gap-2">
                    {suggestedQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="justify-start h-auto text-left whitespace-normal bg-transparent"
                        onClick={() => handleSuggestedQuestion(question)}
                        disabled={status === "streaming"}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`rounded-lg px-4 py-2 max-w-[80%] ${
                          message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        {message.parts.map((part, index) => {
                          if (part.type === "text") {
                            return (
                              <div key={index} className="text-sm whitespace-pre-wrap">
                                {part.text}
                              </div>
                            )
                          }
                          return null
                        })}
                      </div>
                    </div>
                  ))}
                  {status === "streaming" && messages[messages.length - 1]?.role === "user" && (
                    <div className="flex justify-start">
                      <div className="flex gap-2 items-center px-4 py-2 rounded-lg bg-muted">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm text-muted-foreground">Thinking...</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </ScrollArea>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about waste reduction strategies..."
                disabled={status === "streaming"}
                className="flex-1"
              />
              <Button type="submit" disabled={status === "streaming" || !inputValue.trim()} size="icon">
                {status === "streaming" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Quick Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Share specific details about your waste types and volumes for better recommendations</li>
              <li>• Ask about cost-benefit analysis for different waste reduction strategies</li>
              <li>• Inquire about industry-specific best practices and case studies</li>
              <li>• Request step-by-step implementation plans for suggested solutions</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
