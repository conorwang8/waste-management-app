"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, CheckCircle2, Upload, XCircle } from "lucide-react"
import Link from "next/link"

// --- Assuming these shadcn/ui table imports are available ---
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"


// ----------------------------------------------------------------------
// Reusable Component: Data Display Table
// ----------------------------------------------------------------------

interface DataDisplayTableProps {
  data: Record<string, any>[]
  dataType: string
}

const DataDisplayTable = ({ data, dataType }: DataDisplayTableProps) => {
  if (!data || data.length === 0) {
    return <p className="text-center text-muted-foreground mt-4">No {dataType} data loaded yet.</p>
  }

  // Extract all unique keys from the objects to use as headers
  const headers = Array.from(new Set(data.flatMap(Object.keys)))

  return (
    <div className="mt-6 border rounded-lg overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((header) => (
              <TableHead key={header} className="whitespace-nowrap">{header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {headers.map((header) => (
                <TableCell key={header}>
                  {/* Safely display cell content, handling null/undefined */}
                  {String(row[header] ?? '-')}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

// ----------------------------------------------------------------------
// Reusable Component: File Uploader Content
// ----------------------------------------------------------------------

interface FileUploaderProps {
  dataType: "Waste" | "Production"
  onClick: () => void
  isSubmitting: boolean
}

const FileUploaderContent = ({ dataType, onClick, isSubmitting }: FileUploaderProps) => (
  <div className="rounded-lg border border-dashed p-8 text-center shadow-sm">
    <h2 className="text-xl font-semibold mb-2">{dataType} Data Upload</h2>
    <p className="text-sm text-muted-foreground mb-4">
      Upload a JSON file containing {dataType.toLowerCase()} records.
    </p>
    
    <Button 
      onClick={onClick} 
      disabled={isSubmitting}
      className="max-w-xs w-full"
    >
      <Upload className="mr-2 h-4 w-4" />
      {isSubmitting ? "Processing..." : `Select ${dataType} JSON File`}
    </Button>

    <p className="mt-4 text-xs text-muted-foreground">
      Accepted format: JSON (.json)
    </p>
  </div>
)


// ----------------------------------------------------------------------
// Main Page Component
// ----------------------------------------------------------------------

export default function DataInputPage() {
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("waste")
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // State to hold the parsed data
  const [wasteData, setWasteData] = useState<Record<string, any>[] | null>(null)
  const [productionData, setProductionData] = useState<Record<string, any>[] | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmissionComplete = (data: any, type: "Waste" | "Production") => {
    console.log(`[v0] ${type} data submitted:`, data)
    
    if (type === "Waste") {
      setWasteData(data)
    } else {
      setProductionData(data)
    }
    
    setShowSuccess(true)
    setIsSubmitting(false)
    
    setTimeout(() => setShowSuccess(false), 3000)
  }

  // Handler to trigger the hidden file input
  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
    setShowError(null); // Clear previous errors on new attempt
  }

  // Handler for when a file is selected
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsSubmitting(true)
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const parsedData = JSON.parse(content)

        if (!Array.isArray(parsedData) || parsedData.length === 0) {
            throw new Error("File must contain a non-empty JSON array of records.")
        }

        // Determine which handler to call based on the active tab
        if (activeTab === "waste") {
          handleSubmissionComplete(parsedData, "Waste")
        } else if (activeTab === "production") {
          handleSubmissionComplete(parsedData, "Production")
        }
        
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred."
        console.error("Error processing JSON file:", error)
        setShowError(`Failed to load file: ${errorMessage}`)
        setIsSubmitting(false)
      } finally {
        // Clear the file input value
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
      }
    }

    reader.onerror = () => {
        setShowError("Error reading the file content.")
        setIsSubmitting(false)
    }

    // Read the file content as text
    reader.readAsText(file)
  }


  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Data Input</h1>
              <p className="text-sm text-muted-foreground">Upload waste and production data via JSON</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {showSuccess && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-100 p-4 text-green-700 transition-opacity duration-300">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-medium">Data uploaded and recorded successfully!</span>
          </div>
        )}

        {showError && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-100 p-4 text-red-700 transition-opacity duration-300">
            <XCircle className="h-5 w-5" />
            <span className="font-medium">{showError}</span>
          </div>
        )}

        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          className="hidden"
          disabled={isSubmitting}
        />

        <Tabs defaultValue="waste" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="waste">Waste Data</TabsTrigger>
            <TabsTrigger value="production">Production Data</TabsTrigger>
          </TabsList>

          <TabsContent value="waste" className="mt-6">
            <FileUploaderContent 
              dataType="Waste" 
              onClick={handleButtonClick} 
              isSubmitting={isSubmitting && activeTab === 'waste'}
            />
            {wasteData && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-2">{wasteData.length} Waste Records Loaded:</h3>
                    <DataDisplayTable data={wasteData} dataType="Waste" />
                </div>
            )}
          </TabsContent>

          <TabsContent value="production" className="mt-6">
            <FileUploaderContent 
              dataType="Production" 
              onClick={handleButtonClick} 
              isSubmitting={isSubmitting && activeTab === 'production'}
            />
            {productionData && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-2">{productionData.length} Production Records Loaded:</h3>
                    <DataDisplayTable data={productionData} dataType="Production" />
                </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}