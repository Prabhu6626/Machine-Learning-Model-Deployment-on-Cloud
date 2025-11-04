import { type NextRequest, NextResponse } from "next/server"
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
 * POST /api/validate
 * Validate input data without making a prediction
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { data } = body

    const validation = validateInput(data)

    return NextResponse.json(
      {
        valid: validation.valid,
        error: validation.error || null,
        timestamp: new Date().toISOString(),
      },
      { status: 200, headers: corsHeaders },
    )
  } catch (error) {
    return NextResponse.json(
      {
        valid: false,
        error: "Validation request failed",
      },
      { status: 400, headers: corsHeaders },
    )
  }
}
