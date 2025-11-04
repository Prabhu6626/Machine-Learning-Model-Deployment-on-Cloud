import { type NextRequest, NextResponse } from "next/server"
import { predictWithModel } from "@/lib/ml-model"
import { validateInput } from "@/lib/validation"

// CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
}

// Handle CORS preflight
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders })
}

/**
 * POST /api/predict
 *
 * Make predictions using the deployed ML model
 *
 * Request body:
 * {
 *   data: string | Record<string, any>
 * }
 *
 * Response:
 * {
 *   prediction: string
 *   confidence: number
 *   modelVersion: string
 *   processingTime: number
 * }
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    // Parse request body
    const body = await request.json()
    const { data } = body

    // Validate input
    const validation = validateInput(data)
    if (!validation.valid) {
      return NextResponse.json(
        {
          error: "Invalid input data",
          code: "INVALID_INPUT",
          details: validation.error,
        },
        { status: 400, headers: corsHeaders },
      )
    }

    // Make prediction
    const prediction = await predictWithModel(data)

    const processingTime = Date.now() - startTime

    return NextResponse.json(
      {
        prediction: prediction.result,
        confidence: prediction.confidence,
        modelVersion: "1.0.0",
        processingTime,
      },
      { status: 200, headers: corsHeaders },
    )
  } catch (error) {
    const processingTime = Date.now() - startTime

    console.error("[API Error]", error)

    return NextResponse.json(
      {
        error: "Prediction failed",
        code: "PREDICTION_ERROR",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500, headers: corsHeaders },
    )
  }
}
