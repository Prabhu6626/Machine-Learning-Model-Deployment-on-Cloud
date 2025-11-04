/**
 * API Testing Script
 * Tests all endpoints to ensure proper functionality
 *
 * Usage: npx ts-node scripts/test-api.ts
 */

const BASE_URL = "http://localhost:3000"

interface TestResult {
  name: string
  passed: boolean
  time: number
  error?: string
}

const results: TestResult[] = []

async function test(name: string, fn: () => Promise<any>) {
  const start = Date.now()
  try {
    await fn()
    const time = Date.now() - start
    results.push({ name, passed: true, time })
    console.log(`✓ ${name} (${time}ms)`)
  } catch (error) {
    const time = Date.now() - start
    results.push({
      name,
      passed: false,
      time,
      error: error instanceof Error ? error.message : String(error),
    })
    console.log(`✗ ${name} - ${error}`)
  }
}

async function runTests() {
  console.log("Starting API tests...\n")

  // Health check
  await test("Health Check", async () => {
    const res = await fetch(`${BASE_URL}/api/health`)
    if (!res.ok) throw new Error("Health check failed")
    const data = await res.json()
    if (!data.status) throw new Error("Invalid health response")
  })

  // Single prediction
  await test("Single Prediction", async () => {
    const res = await fetch(`${BASE_URL}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: "test input" }),
    })
    if (!res.ok) throw new Error("Prediction failed")
    const data = await res.json()
    if (!data.prediction || typeof data.confidence !== "number") {
      throw new Error("Invalid prediction response")
    }
  })

  // Batch prediction
  await test("Batch Predictions", async () => {
    const res = await fetch(`${BASE_URL}/api/batch-predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { id: "1", data: "test 1" },
          { id: "2", data: "test 2" },
        ],
      }),
    })
    if (!res.ok) throw new Error("Batch prediction failed")
    const data = await res.json()
    if (!Array.isArray(data.results)) throw new Error("Invalid batch response")
  })

  // Input validation
  await test("Input Validation", async () => {
    const res = await fetch(`${BASE_URL}/api/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: "valid input" }),
    })
    if (!res.ok) throw new Error("Validation failed")
    const data = await res.json()
    if (typeof data.valid !== "boolean") throw new Error("Invalid validation response")
  })

  // Models list
  await test("Models List", async () => {
    const res = await fetch(`${BASE_URL}/api/models`)
    if (!res.ok) throw new Error("Models list failed")
    const data = await res.json()
    if (!Array.isArray(data.models)) throw new Error("Invalid models response")
  })

  // Metrics
  await test("Get Metrics", async () => {
    const res = await fetch(`${BASE_URL}/api/metrics`)
    if (!res.ok) throw new Error("Metrics failed")
    const data = await res.json()
    if (!data.metrics) throw new Error("Invalid metrics response")
  })

  // Error handling - empty input
  await test("Error Handling (Empty Input)", async () => {
    const res = await fetch(`${BASE_URL}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: "" }),
    })
    if (res.ok) throw new Error("Should have returned error for empty input")
  })

  // CORS support
  await test("CORS Headers", async () => {
    const res = await fetch(`${BASE_URL}/api/predict`, {
      method: "OPTIONS",
      headers: {
        "Access-Control-Request-Method": "POST",
      },
    })
    const headers = res.headers
    if (!headers.get("access-control-allow-origin")) {
      throw new Error("CORS headers missing")
    }
  })

  // Summary
  console.log("\n" + "=".repeat(50))
  const passed = results.filter((r) => r.passed).length
  const total = results.length
  const avgTime = Math.round(results.reduce((sum, r) => sum + r.time, 0) / total)

  console.log(`Results: ${passed}/${total} passed`)
  console.log(`Average response time: ${avgTime}ms`)

  if (passed === total) {
    console.log("All tests passed!")
    process.exit(0)
  } else {
    console.log("Some tests failed!")
    process.exit(1)
  }
}

runTests().catch((error) => {
  console.error("Test runner error:", error)
  process.exit(1)
})
