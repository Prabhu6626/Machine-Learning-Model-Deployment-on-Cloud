"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, CheckCircle, AlertCircle } from "lucide-react"

interface BatchResult {
  totalProcessed: number
  processingTime: number
  results: Array<{
    id?: string
    prediction?: string
    confidence?: number
    error?: string
  }>
}

export function BatchPrediction() {
  const [input, setInput] = useState("[]")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<BatchResult | null>(null)
  const [error, setError] = useState("")

  const handleBatchPredict = async () => {
    if (!input.trim()) {
      setError("Please enter batch data")
      return
    }

    setLoading(true)
    setError("")
    setResult(null)

    try {
      const data = JSON.parse(input)
      if (!Array.isArray(data)) {
        throw new Error("Input must be an array")
      }

      const response = await fetch("/api/batch-predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: data }),
      })

      if (!response.ok) {
        throw new Error("Batch prediction failed")
      }

      const batchResult = await response.json()
      setResult(batchResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Batch Predictions</CardTitle>
          <CardDescription>Process multiple predictions at once (max 100 items)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Batch Data (JSON Array)</label>
            <Textarea
              placeholder={`[
  { "id": "1", "data": "sample 1" },
  { "id": "2", "data": "sample 2" }
]`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 font-mono text-sm min-h-32"
            />
          </div>

          {error && (
            <Alert className="bg-red-500/10 border-red-500/30">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-red-400">{error}</AlertDescription>
            </Alert>
          )}

          <Button onClick={handleBatchPredict} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing Batch...
              </>
            ) : (
              "Process Batch"
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="bg-slate-800/50 border-slate-700 border-green-500/30">
          <CardHeader className="bg-green-500/5">
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Batch Results
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-xs text-slate-400 mb-1">Total Processed</p>
                <p className="text-lg font-semibold text-white">{result.totalProcessed}</p>
              </div>
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-xs text-slate-400 mb-1">Processing Time</p>
                <p className="text-lg font-semibold text-white">{result.processingTime}ms</p>
              </div>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {result.results.map((item, idx) => (
                <div key={idx} className="bg-slate-700/30 p-3 rounded text-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">Item {item.id || idx + 1}</span>
                    {item.error ? (
                      <Badge className="bg-red-500/20 text-red-300 border border-red-500/30">Error</Badge>
                    ) : (
                      <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">Success</Badge>
                    )}
                  </div>
                  {item.prediction && (
                    <>
                      <p className="text-slate-300">Prediction: {item.prediction}</p>
                      <p className="text-slate-400">Confidence: {(item.confidence! * 100).toFixed(1)}%</p>
                    </>
                  )}
                  {item.error && <p className="text-red-400">{item.error}</p>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
