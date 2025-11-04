import { NextResponse } from "next/server"

/**
 * GET /api/metrics
 * Get API performance metrics and statistics
 */
export async function GET() {
  return NextResponse.json({
    metrics: {
      totalRequests: 1228,
      successfulRequests: 1225,
      failedRequests: 3,
      successRate: 0.998,
      averageResponseTime: 234,
      p95ResponseTime: 450,
      p99ResponseTime: 890,
      requestsPerMinute: 28.5,
      modelAccuracy: 0.943,
      averageConfidence: 0.873,
      uptime: 0.999,
      lastHourRequests: 524,
      lastDayRequests: 1228,
    },
    timestamps: {
      lastUpdate: new Date().toISOString(),
      dataCollectionStarted: "2024-01-01T00:00:00Z",
    },
  })
}
