import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Server } from "lucide-react"

export function DeploymentStatus() {
  return (
    <div className="space-y-4">
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-500" />
            Deployment Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">API Server</p>
              <p className="text-xs text-slate-500 mt-1">Production environment</p>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">
              <CheckCircle className="w-3 h-3 mr-1" />
              Running
            </Badge>
          </div>

          <div className="h-px bg-slate-700" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Model Server</p>
              <p className="text-xs text-slate-500 mt-1">v1.0.0 - TensorFlow</p>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">
              <CheckCircle className="w-3 h-3 mr-1" />
              Loaded
            </Badge>
          </div>

          <div className="h-px bg-slate-700" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Database Connection</p>
              <p className="text-xs text-slate-500 mt-1">Monitoring active</p>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">
              <CheckCircle className="w-3 h-3 mr-1" />
              Connected
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
