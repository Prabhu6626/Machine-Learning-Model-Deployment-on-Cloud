# Contributing Guide

## Development Setup

\`\`\`bash
# Clone repository
git clone https://github.com/yourusername/ml-deployment.git
cd ml-deployment

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Start development server
npm run dev
\`\`\`

## Project Structure

\`\`\`
src/
├── app/
│   ├── api/           # API routes
│   ├── page.tsx       # Main page
│   └── layout.tsx     # Root layout
├── components/        # React components
├── lib/               # Utility functions
├── scripts/           # Utility scripts
└── public/            # Static assets
\`\`\`

## Code Standards

- Use TypeScript for all new code
- Follow ESLint configuration
- Add tests for new features
- Document complex logic
- Use functional components

## Making Changes

1. Create a new branch: \`git checkout -b feature/your-feature\`
2. Make your changes
3. Run tests: \`npm test\`
4. Commit: \`git commit -am 'Add feature'\`
5. Push: \`git push origin feature/your-feature\`
6. Open a Pull Request

## Testing

\`\`\`bash
# Run all tests
npm test

# Run specific test
npm test -- test-file.ts

# Run with coverage
npm test -- --coverage

# Test API endpoints
npm run test:api
\`\`\`

## Deployment

Deployments are automated via GitHub Actions on push to \`main\` branch.

Manual deployment:
\`\`\`bash
npm run build
npm run deploy
\`\`\`

## Reporting Issues

- Check existing issues first
- Provide detailed description
- Include steps to reproduce
- Attach error logs if applicable

## License

This project is licensed under the MIT License.
\`\`\`
