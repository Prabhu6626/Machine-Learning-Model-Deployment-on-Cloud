import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ApiDocumentation() {
  return (
    <div className="space-y-6">
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">REST API Endpoint</CardTitle>
          <CardDescription>Complete API documentation and examples</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Badge className="bg-blue-600">POST</Badge>
              /api/predict
            </h3>
            <p className="text-sm text-slate-400 mb-3">Make predictions using the deployed ML model</p>

            <div className="bg-slate-900/50 p-4 rounded border border-slate-700">
              <p className="text-xs text-slate-400 mb-2">Request Body:</p>
              <pre className="text-xs text-slate-300 overflow-x-auto">
                {`{
  "data": "your_input_data_here"
}`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Response</h3>
            <div className="bg-slate-900/50 p-4 rounded border border-slate-700">
              <p className="text-xs text-slate-400 mb-2">Success (200):</p>
              <pre className="text-xs text-slate-300 overflow-x-auto">
                {`{
  "prediction": "positive",
  "confidence": 0.95,
  "modelVersion": "1.0.0",
  "processingTime": 145
}`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Example Usage</h3>
            <div className="bg-slate-900/50 p-4 rounded border border-slate-700">
              <pre className="text-xs text-slate-300 overflow-x-auto">
                {`const response = await fetch('/api/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    data: "your_input_data"
  })
});

const result = await response.json();
console.log(result);`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Error Handling</h3>
            <div className="bg-slate-900/50 p-4 rounded border border-slate-700">
              <p className="text-xs text-slate-400 mb-2">Error Response (400):</p>
              <pre className="text-xs text-slate-300 overflow-x-auto">
                {`{
  "error": "Invalid input data",
  "code": "INVALID_INPUT",
  "details": "Input must be a non-empty string"
}`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Authentication</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-400">
          <p>
            The current deployment does not require authentication. For production deployments, add API key
            authentication:
          </p>
          <div className="bg-slate-900/50 p-3 rounded text-xs font-mono">Authorization: Bearer YOUR_API_KEY</div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Rate Limiting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-400">
          <p>Current limits (can be adjusted):</p>
          <ul className="list-disc list-inside space-y-1">
            <li>1000 requests per hour</li>
            <li>100 concurrent requests</li>
            <li>5MB max request size</li>
            <li>30 second timeout</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
