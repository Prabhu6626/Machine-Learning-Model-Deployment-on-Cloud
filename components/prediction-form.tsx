"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, CheckCircle } from "lucide-react"

interface PredictionResult {
  prediction: string
  confidence: number
  modelVersion: string
  processingTime: number
}

export function PredictionForm() {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState("")

  const handlePredict = async () => {
    if (!input.trim()) {
      setError("Please enter input data")
      return
    }

    setLoading(true)
    setError("")
    setResult(null)

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: input }),
      })

      if (!response.ok) {
        throw new Error("Prediction failed")
      }

      const data = await response.json()
      setResult(data)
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
          <CardTitle className="text-white">Make a Prediction</CardTitle>
          <CardDescription>Enter your data and get real-time predictions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Input Data</label>
            <Textarea
              placeholder="Enter your input data (e.g., crop features, image data, etc.)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 min-h-24"
            />
          </div>

          {error && (
            <Alert className="bg-red-500/10 border-red-500/30">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-red-400">{error}</AlertDescription>
            </Alert>
          )}

          <Button onClick={handlePredict} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              "Get Prediction"
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="bg-slate-800/50 border-slate-700 border-green-500/30">
          <CardHeader className="bg-green-500/5">
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Prediction Result
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 p-4 rounded">
                <p className="text-sm text-slate-400 mb-1">Prediction</p>
                <p className="text-lg font-semibold text-white">{result.prediction}</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded">
                <p className="text-sm text-slate-400 mb-1">Confidence</p>
                <p className="text-lg font-semibold text-blue-400">{(result.confidence * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 p-4 rounded">
                <p className="text-sm text-slate-400 mb-1">Model Version</p>
                <p className="text-sm text-white font-mono">{result.modelVersion}</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded">
                <p className="text-sm text-slate-400 mb-1">Processing Time</p>
                <p className="text-sm text-white">{result.processingTime}ms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
