# Monitoring & Analytics Setup

## Vercel Analytics (Built-in)

The application includes Vercel Web Analytics automatically. View metrics in:
\`https://vercel.com/[project]/analytics\`

**Metrics Available**:
- Total requests
- Geographic distribution
- Response time percentiles
- Browser/device breakdown
- Error tracking

## Custom Logging

### Application Logs

Logs are written to console and can be configured to write to files:

\`\`\`typescript
// In production environment
if (process.env.NODE_ENV === 'production') {
  const fs = require('fs')
  const logStream = fs.createWriteStream('logs/app.log', { flags: 'a' })
  
  console.log = (msg) => {
    logStream.write(\`[\${new Date().toISOString()}] \${msg}\\n\`)
  }
}
\`\`\`

### API Metrics Tracking

Monitor key metrics in \`/api/metrics\`:

\`\`\`bash
# Get current metrics
curl http://localhost:3000/api/metrics
\`\`\`

## Error Monitoring with Sentry

### Setup

\`\`\`bash
npm install @sentry/nextjs
\`\`\`

### Configuration

\`\`\`typescript
// next.config.mjs
import withSentryConfig from '@sentry/nextjs/withSentryConfig.js'

export default withSentryConfig(
  {
    // your Next.js config...
  },
  {
    org: 'your-org',
    project: 'ml-api',
    authToken: process.env.SENTRY_AUTH_TOKEN,
  }
)
\`\`\`

## Performance Monitoring

### Metrics to Track

1. **Throughput**: Requests per minute
2. **Latency**: Response times (avg, p95, p99)
3. **Error Rate**: Failed requests percentage
4. **Resource Usage**: CPU, memory, disk
5. **Model Accuracy**: Prediction correctness
6. **Cost**: Cloud service expenses

### Thresholds & Alerts

| Metric | Warning | Critical |
|--------|---------|----------|
| Error Rate | 2% | 5% |
| Response Time (p99) | 1000ms | 5000ms |
| CPU Usage | 70% | 90% |
| Memory Usage | 75% | 90% |

## Dashboard Setup

Create a monitoring dashboard with:

- Real-time request volume chart
- Error rate trend
- Response time distribution
- Geographic request heatmap
- Cost tracking
- Model accuracy metrics

---

Set up comprehensive monitoring for production reliability.
