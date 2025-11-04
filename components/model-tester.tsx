"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Copy, Download } from "lucide-react"

export function ModelTester() {
  const [copied, setCopied] = useState(false)

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const curlExample = `curl -X POST http://localhost:3000/api/predict \\
  -H "Content-Type: application/json" \\
  -d '{"data": "test input"}'`

  const pythonExample = `import requests

response = requests.post(
    'http://localhost:3000/api/predict',
    json={'data': 'test input'}
)
result = response.json()
print(result)`

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Quick Test</CardTitle>
        <CardDescription>Test the API with these command examples</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Badge className="bg-green-600">cURL</Badge>
          </h4>
          <div className="relative">
            <pre className="bg-slate-900/50 p-4 rounded border border-slate-700 text-xs text-slate-300 overflow-x-auto">
              {curlExample}
            </pre>
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 h-8 w-8 p-0"
              onClick={() => copyCode(curlExample)}
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Badge className="bg-blue-600">Python</Badge>
          </h4>
          <div className="relative">
            <pre className="bg-slate-900/50 p-4 rounded border border-slate-700 text-xs text-slate-300 overflow-x-auto">
              {pythonExample}
            </pre>
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 h-8 w-8 p-0"
              onClick={() => copyCode(pythonExample)}
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            Download SDK
          </Button>
          <Button variant="outline" className="flex-1 border-slate-600 text-white hover:bg-slate-700 bg-transparent">
            <ArrowRight className="w-4 h-4 mr-2" />
            View Docs
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
