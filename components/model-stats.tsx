"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

const predictionData = [
  { hour: "00:00", predictions: 42, successful: 41 },
  { hour: "02:00", predictions: 85, successful: 83 },
  { hour: "04:00", predictions: 120, successful: 118 },
  { hour: "06:00", predictions: 203, successful: 201 },
  { hour: "08:00", predictions: 356, successful: 352 },
  { hour: "10:00", predictions: 458, successful: 455 },
  { hour: "12:00", predictions: 523, successful: 520 },
  { hour: "14:00", predictions: 489, successful: 487 },
]

const confidenceData = [
  { range: "0-20%", count: 5 },
  { range: "20-40%", count: 15 },
  { range: "40-60%", count: 45 },
  { range: "60-80%", count: 320 },
  { range: "80-100%", count: 843 },
]

export function ModelStats() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-400">Total Predictions</p>
            <p className="text-3xl font-bold text-white mt-2">1,228</p>
            <p className="text-xs text-green-400 mt-2">↑ 12% from yesterday</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-400">Success Rate</p>
            <p className="text-3xl font-bold text-white mt-2">99.8%</p>
            <p className="text-xs text-slate-400 mt-2">2 failed requests</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-400">Avg Confidence</p>
            <p className="text-3xl font-bold text-white mt-2">87.3%</p>
            <p className="text-xs text-slate-400 mt-2">Overall model reliability</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Predictions Over Time</CardTitle>
          <CardDescription>Request volume and success rate (last 24h)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={predictionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="hour" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              <Line type="monotone" dataKey="predictions" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="successful" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Confidence Distribution</CardTitle>
          <CardDescription>Model prediction confidence levels</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={confidenceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="range" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
