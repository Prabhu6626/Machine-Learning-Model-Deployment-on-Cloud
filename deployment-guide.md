# ML Model Deployment Guide

## Prerequisites

- Node.js 18+ or Docker
- ML Model files (ONNX, TensorFlow, PyTorch)
- Git for version control

## Local Development

### Setup

\`\`\`bash
# Clone repository
git clone <your-repo>
cd ml-deployment

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Create models directory
mkdir -p models

# Place your trained model in:
# ./models/model.onnx (for ONNX)
# or ./models/model.pb (for TensorFlow)
\`\`\`

### Running Locally

\`\`\`bash
# Development server
npm run dev

# Access at http://localhost:3000

# Build for production
npm run build

# Start production server
npm start
\`\`\`

## Docker Deployment

### Build Docker Image

\`\`\`bash
# Build image
docker build -t ml-api:1.0 .

# Run container
docker run -p 3000:3000 ml-api:1.0

# Using docker-compose
docker-compose -f docker-compose.example.yml up
\`\`\`

### Push to Registry

\`\`\`bash
# Tag image
docker tag ml-api:1.0 myregistry/ml-api:1.0

# Push to registry
docker push myregistry/ml-api:1.0
\`\`\`

## Cloud Deployment

### Vercel (Recommended for Next.js)

\`\`\`bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Configure environment variables in Vercel dashboard
# Deploy again to apply env vars
vercel --prod
\`\`\`

**Costs**: ~$0.60 per 1M requests

### AWS (EC2 + App Runner)

\`\`\`bash
# Using AWS App Runner (easiest)
1. Push image to ECR
2. Create App Runner service pointing to ECR
3. Configure environment variables
4. Deploy

# Using EC2:
ssh ubuntu@your-ec2-instance.com
git clone <your-repo>
cd ml-deployment
./deploy.sh
\`\`\`

### Google Cloud (Cloud Run)

\`\`\`bash
# Deploy to Cloud Run
gcloud run deploy ml-api \\
  --source . \\
  --platform managed \\
  --region us-central1 \\
  --allow-unauthenticated \\
  --set-env-vars NODE_ENV=production
\`\`\`

### Azure (Container Instances)

\`\`\`bash
# Deploy using Azure CLI
az container create \\
  --resource-group myResourceGroup \\
  --name ml-api \\
  --image myregistry/ml-api:1.0 \\
  --ports 3000 \\
  --environment-variables NODE_ENV=production
\`\`\`

## Kubernetes Deployment

### Setup Cluster

\`\`\`bash
# Apply Kubernetes manifests
kubectl apply -f kubernetes.example.yml

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl get services

# View logs
kubectl logs -l app=ml-api

# Scale deployment
kubectl scale deployment ml-api-deployment --replicas=5

# Update image
kubectl set image deployment/ml-api-deployment \\
  ml-api=myregistry/ml-api:2.0
\`\`\`

## Performance Optimization

### For Production

1. **Enable Caching**
   \`\`\`typescript
   // Cache responses for identical inputs
   const cache = new Map()
   \`\`\`

2. **Use CDN**
   - Serve static files via CDN
   - Cache model files at edge

3. **Database Indexing**
   - Index prediction logging tables
   - Regular maintenance

4. **Model Optimization**
   \`\`\`bash
   # Quantize model to reduce size
   python3 scripts/quantize.py

   # Result: 75% size reduction
   \`\`\`

### Scaling

- **Vertical**: Increase CPU/memory per instance
- **Horizontal**: Add more instances behind load balancer
- **Auto-scaling**: Configure based on CPU/memory metrics

## Monitoring

### Metrics to Track

- Requests per second
- Average response time
- P99 response time
- Error rate
- Model accuracy
- Uptime percentage

### Setup Monitoring

\`\`\`bash
# Using Vercel Analytics (built-in)
# View in Vercel dashboard

# Using Datadog
npm install dd-trace

# Using New Relic
npm install newrelic
\`\`\`

## Logging

\`\`\`bash
# Check application logs
npm run logs

# Production logs
tail -f logs/production.log

# Error logs
tail -f logs/error.log
\`\`\`

## Security

- Use HTTPS for all connections
- Add authentication for production
- Implement rate limiting
- Validate all inputs
- Use secrets management
- Regular security audits

## Troubleshooting

### Model Not Loading

1. Check model file path
2. Verify file permissions
3. Check file format matches loader
4. Review error logs

### Slow Predictions

1. Check system resources
2. Monitor API response times
3. Consider model quantization
4. Implement caching

### High Memory Usage

1. Check for memory leaks
2. Implement garbage collection
3. Reduce batch size
4. Use model pruning

## Maintenance

### Regular Tasks

- Monitor API metrics daily
- Review error logs
- Update dependencies monthly
- Backup model files
- Test disaster recovery

### Updating Models

1. Train new model
2. Test locally
3. Deploy to staging
4. Run validation tests
5. Gradual rollout to production

## Cost Optimization

| Platform | Cost | Notes |
|----------|------|-------|
| Vercel | $0.60/M requests | Best for Next.js |
| AWS EC2 | $10-50/month | More control |
| GCP Cloud Run | $0.40/M requests | Pay per execution |
| Azure | $15-100/month | Enterprise option |
| Kubernetes | Self-managed | Lowest cost at scale |

## Support & Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Docker Documentation](https://docs.docker.com)
- [Kubernetes Docs](https://kubernetes.io/docs)

---

For production deployments, follow security best practices and enable monitoring.
