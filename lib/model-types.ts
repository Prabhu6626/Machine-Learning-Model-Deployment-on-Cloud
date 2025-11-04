/**
 * TypeScript Types and Interfaces for ML Model
 */

export interface PredictionRequest {
  data: string | Record<string, any>
  modelVersion?: string
}

export interface PredictionResponse {
  prediction: string
  confidence: number
  modelVersion: string
  processingTime: number
}

export interface ModelConfig {
  modelType: "classification" | "regression" | "detection"
  version: string
  inputShape: number[]
  outputShape: number[]
  framework: "tensorflow" | "pytorch" | "onnx"
  description: string
}

export interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
  totalSamples: number
}

export interface ApiError {
  error: string
  code: string
  details: string
  timestamp: string
}

export interface HealthStatus {
  status: "healthy" | "degraded" | "unhealthy"
  modelLoaded: boolean
  lastPredictionTime: number
  averageResponseTime: number
  totalPredictions: number
}
