import { type NextRequest, NextResponse } from "next/server"
import { predictWithModel } from "@/lib/ml-model"
import { validateInput } from "@/lib/validation"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders })
}

/**
 * POST /api/batch-predict
 * Process multiple predictions in batch
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    const body = await request.json()
    const { items } = body

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        {
          error: "Invalid batch data",
          code: "INVALID_BATCH",
          details: "Must provide array of items",
        },
        { status: 400, headers: corsHeaders },
      )
    }

    if (items.length > 100) {
      return NextResponse.json(
        {
          error: "Batch too large",
          code: "BATCH_TOO_LARGE",
          details: "Maximum 100 items per batch",
        },
        { status: 413, headers: corsHeaders },
      )
    }

    // Process each item
    const results = await Promise.all(
      items.map(async (item) => {
        const validation = validateInput(item.data)
        if (!validation.valid) {
          return { error: validation.error, data: null }
        }
        try {
          const prediction = await predictWithModel(item.data)
          return {
            prediction: prediction.result,
            confidence: prediction.confidence,
            id: item.id,
          }
        } catch (error) {
          return {
            error: "Prediction failed",
            id: item.id,
          }
        }
      }),
    )

    return NextResponse.json(
      {
        results,
        totalProcessed: items.length,
        processingTime: Date.now() - startTime,
      },
      { status: 200, headers: corsHeaders },
    )
  } catch (error) {
    console.error("[Batch API Error]", error)
    return NextResponse.json(
      {
        error: "Batch processing failed",
        code: "BATCH_ERROR",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500, headers: corsHeaders },
    )
  }
}
