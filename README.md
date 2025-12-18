# AWS GenAI RAG Application

A proof-of-concept Retrieval-Augmented Generation (RAG) application built on AWS serverless architecture, demonstrating scalability and modern cloud-native development practices.

## Architecture

- **Frontend**: React + TypeScript + Vite hosted on AWS Amplify
- **Authentication**: Amazon Cognito with OAuth providers (Google, Facebook, Amazon)
- **Backend**: AWS Lambda functions with API Gateway
- **AI/ML**: Amazon Bedrock with Claude models
- **Vector Database**: OpenSearch Serverless for document embeddings
- **Storage**: S3 for document storage
- **Infrastructure**: Serverless architecture with auto-scaling

## Features

- Multi-provider OAuth authentication (Google, Facebook, Amazon, Email)
- Intelligent question answering using RAG architecture
- Pre-populated knowledge base with curated documents
- Smart response logic (knowledge base vs foundation model)
- Retry logic and error handling
- Rate limiting and security controls
- Responsive chat interface

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS Amplify CLI installed globally

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Configure your AWS credentials and update `.env.local` with your values

5. Initialize Amplify (when AWS credentials are configured):
   ```bash
   npm run amplify:init
   ```

### Development

Start the development server:
```bash
npm run dev
```

### Building

Build for production:
```bash
npm run build
```

## Project Structure

```
aws-genai-rag-app/
├── frontend/                 # Frontend-specific code
│   ├── components/          # React components
│   ├── services/           # API and service classes
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── backend/                 # Backend Lambda functions
│   └── lambda/             # Lambda function code
├── infrastructure/          # Infrastructure as Code
│   ├── cloudformation/     # CloudFormation templates
│   └── cdk/               # CDK code (if used)
├── docs/                   # Documentation
├── src/                    # Main React application source
└── public/                 # Static assets
```

## Environment Variables

See `.env.example` for required environment variables. Copy to `.env.local` and configure with your AWS resource values.

## Deployment

The application is designed to be deployed using AWS Amplify with the included `amplify.yml` configuration.

## Contributing

This is a proof-of-concept application. Follow the implementation tasks in the specification documents for development guidance.

## License

This project is for demonstration purposes.