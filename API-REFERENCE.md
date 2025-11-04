# ML Model API Reference

Complete API documentation for the ML Model Deployment Platform.

## Base URL

\`\`\`
https://your-domain.com/api
\`\`\`

## Authentication

Currently no authentication required. For production, implement API keys:

\`\`\`bash
Authorization: Bearer YOUR_API_KEY
\`\`\`

## Rate Limiting

- **Limit**: 1000 requests per hour
- **Headers**: 
  - \`X-RateLimit-Limit: 1000\`
  - \`X-RateLimit-Remaining: 999\`
  - \`X-RateLimit-Reset: 1234567890\`

## Endpoints

### 1. Make Prediction

**Request**:
\`\`\`bash
POST /predict
Content-Type: application/json

{
  "data": "input_data"
}
\`\`\`

**Response** (200):
\`\`\`json
{
  "prediction": "class_label",
  "confidence": 0.95,
  "modelVersion": "1.0.0",
  "processingTime": 145
}
\`\`\`

**Error** (400):
\`\`\`json
{
  "error": "Invalid input data",
  "code": "INVALID_INPUT",
  "details": "Input cannot be empty"
}
\`\`\`

---

### 2. Batch Predictions

**Request**:
\`\`\`bash
POST /batch-predict
Content-Type: application/json

{
  "items": [
    { "id": "1", "data": "first sample" },
    { "id": "2", "data": "second sample" }
  ]
}
\`\`\`

**Response** (200):
\`\`\`json
{
  "results": [
    { "id": "1", "prediction": "positive", "confidence": 0.92 },
    { "id": "2", "prediction": "negative", "confidence": 0.88 }
  ],
  "totalProcessed": 2,
  "processingTime": 280
}
\`\`\`

**Limits**:
- Maximum 100 items per request
- Total payload < 5MB

---

### 3. Validate Input

**Request**:
\`\`\`bash
POST /validate
Content-Type: application/json

{
  "data": "input_to_validate"
}
\`\`\`

**Response** (200):
\`\`\`json
{
  "valid": true,
  "error": null,
  "timestamp": "2024-01-15T10:30:00Z"
}
\`\`\`

---

### 4. List Models

**Request**:
\`\`\`bash
GET /models
\`\`\`

**Response** (200):
\`\`\`json
{
  "models": [
    {
      "id": "model-v1",
      "name": "Classification Model v1.0",
      "version": "1.0.0",
      "type": "classification",
      "accuracy": 0.94,
      "status": "active"
    }
  ],
  "total": 1
}
\`\`\`

---

### 5. Get Metrics

**Request**:
\`\`\`bash
GET /metrics
\`\`\`

**Response** (200):
\`\`\`json
{
  "metrics": {
    "totalRequests": 1228,
    "successfulRequests": 1225,
    "successRate": 0.998,
    "averageResponseTime": 234,
    "requestsPerMinute": 28.5
  }
}
\`\`\`

---

### 6. Health Check

**Request**:
\`\`\`bash
GET /health
\`\`\`

**Response** (200):
\`\`\`json
{
  "status": "healthy",
  "modelLoaded": true,
  "version": "1.0.0",
  "timestamp": "2024-01-15T10:30:00Z"
}
\`\`\`

---

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| INVALID_INPUT | 400 | Input data validation failed |
| INVALID_BATCH | 400 | Batch format incorrect |
| BATCH_TOO_LARGE | 413 | Batch exceeds size limits |
| PREDICTION_ERROR | 500 | Model inference failed |
| SERVER_ERROR | 500 | Internal server error |

---

## Examples

### Python

\`\`\`python
import requests
import json

BASE_URL = "https://api.example.com"

# Single prediction
response = requests.post(
    f"{BASE_URL}/predict",
    json={"data": "sample input"},
    headers={"Content-Type": "application/json"}
)
result = response.json()
print(result['prediction'])

# Batch predictions
batch_data = {
    "items": [
        {"id": "1", "data": "sample 1"},
        {"id": "2", "data": "sample 2"}
    ]
}
response = requests.post(
    f"{BASE_URL}/batch-predict",
    json=batch_data
)
results = response.json()
print(results['results'])
\`\`\`

### JavaScript

\`\`\`javascript
const BASE_URL = "https://api.example.com"

// Single prediction
const response = await fetch(`${BASE_URL}/predict`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ data: 'sample input' })
})

const result = await response.json()
console.log(result.prediction)

// Batch predictions
const batchResponse = await fetch(`${BASE_URL}/batch-predict`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [
      { id: '1', data: 'sample 1' },
      { id: '2', data: 'sample 2' }
    ]
  })
})

const batchResults = await batchResponse.json()
console.log(batchResults.results)
\`\`\`

### cURL

\`\`\`bash
# Single prediction
curl -X POST https://api.example.com/predict \\
  -H "Content-Type: application/json" \\
  -d '{"data":"sample input"}'

# Batch predictions
curl -X POST https://api.example.com/batch-predict \\
  -H "Content-Type: application/json" \\
  -d '{
    "items": [
      {"id": "1", "data": "sample 1"},
      {"id": "2", "data": "sample 2"}
    ]
  }'
\`\`\`

---

## Best Practices

1. **Error Handling**: Always check response status codes
2. **Timeouts**: Set 30-second timeout for requests
3. **Retry Logic**: Implement exponential backoff
4. **Caching**: Cache identical predictions locally
5. **Monitoring**: Track API metrics and errors
6. **Rate Limiting**: Respect rate limit headers

---

Last Updated: 2024-01-15
