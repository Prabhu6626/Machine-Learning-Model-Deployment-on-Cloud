"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Zap, BarChart3, Settings } from "lucide-react"
import { PredictionForm } from "@/components/prediction-form"
import { ModelStats } from "@/components/model-stats"
import { ApiDocumentation } from "@/components/api-documentation"

export default function Home() {
  const [activeTab, setActiveTab] = useState("predict")

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-white">ML Model API</h1>
              </div>
              <p className="text-slate-400">Professional ML Model Deployment Platform</p>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border border-green-500/30 text-sm px-3 py-1">
              <CheckCircle className="w-3 h-3 mr-1" />
              Active
            </Badge>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Model Status</p>
                  <p className="text-2xl font-bold text-white mt-1">Deployed</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Requests Today</p>
                  <p className="text-2xl font-bold text-white mt-1">1,243</p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Avg Response</p>
                  <p className="text-2xl font-bold text-white mt-1">234ms</p>
                </div>
                <Zap className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="predict" className="data-[state=active]:bg-slate-700">
              Make Prediction
            </TabsTrigger>
            <TabsTrigger value="stats" className="data-[state=active]:bg-slate-700">
              Statistics
            </TabsTrigger>
            <TabsTrigger value="docs" className="data-[state=active]:bg-slate-700">
              API Docs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="predict" className="space-y-4 mt-6">
            <PredictionForm />
          </TabsContent>

          <TabsContent value="stats" className="space-y-4 mt-6">
            <ModelStats />
          </TabsContent>

          <TabsContent value="docs" className="space-y-4 mt-6">
            <ApiDocumentation />
          </TabsContent>
        </Tabs>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-500" />
                Easy Integration
              </CardTitle>
              <CardDescription>REST API for seamless integration</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-400 text-sm space-y-2">
              <p>• Fast deployment with Next.js</p>
              <p>• Built-in API documentation</p>
              <p>• Support for multiple model types</p>
              <p>• Real-time prediction results</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-500" />
                Production Ready
              </CardTitle>
              <CardDescription>Enterprise-grade deployment</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-400 text-sm space-y-2">
              <p>• Scalable architecture</p>
              <p>• Error handling & validation</p>
              <p>• Performance monitoring</p>
              <p>• Automatic logging & tracking</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
