import { NextResponse } from "next/server"

/**
 * GET /api/models
 * List available models and their metadata
 */
export async function GET() {
  return NextResponse.json({
    models: [
      {
        id: "model-v1",
        name: "ML Classification Model v1.0",
        version: "1.0.0",
        type: "classification",
        description: "Text classification model for sentiment analysis",
        accuracy: 0.94,
        framework: "tensorflow",
        inputShape: [-1],
        outputShape: [-1],
        lastUpdated: "2024-01-15",
        status: "active",
      },
      {
        id: "model-v2",
        name: "ML Classification Model v2.0",
        version: "2.0.0",
        type: "classification",
        description: "Improved classification model with better accuracy",
        accuracy: 0.97,
        framework: "tensorflow",
        inputShape: [-1],
        outputShape: [-1],
        lastUpdated: "2024-01-20",
        status: "active",
      },
    ],
    total: 2,
  })
}
