# Deployment Guide

This guide covers deploying the serverless backend infrastructure for the GenAI RAG application.

## Prerequisites

1. **AWS CLI** configured with appropriate permissions
2. **Node.js** 20.x or later
3. **AWS CDK** v2 installed globally: `npm install -g aws-cdk`
4. **TypeScript** compiler: `npm install -g typescript`

## Required AWS Permissions

Your AWS credentials need the following permissions:
- CloudFormation full access
- Lambda full access
- API Gateway full access
- IAM role creation and management
- CloudWatch Logs access
- Cognito access (for integration with auth stack)

## Environment Setup

1. **Set environment variables:**
```bash
export CDK_DEFAULT_ACCOUNT=your-aws-account-id
export CDK_DEFAULT_REGION=us-east-1
export STAGE=dev  # or prod
```

2. **Configure OAuth providers (if not already done):**
```bash
export GOOGLE_CLIENT_ID=your-google-client-id
export GOOGLE_CLIENT_SECRET=your-google-client-secret
export AMAZON_CLIENT_ID=your-amazon-client-id
export AMAZON_CLIENT_SECRET=your-amazon-client-secret
export FACEBOOK_APP_ID=your-facebook-app-id
export FACEBOOK_APP_SECRET=your-facebook-app-secret
```

## Build and Deploy Steps

### 1. Build Lambda Functions

```bash
cd aws-genai-rag-app/backend/lambda
./build.sh
```

This will:
- Install dependencies for all Lambda functions
- Compile TypeScript to JavaScript
- Create deployment packages

### 2. Deploy Infrastructure

```bash
cd aws-genai-rag-app/infrastructure/cdk

# Install CDK dependencies
npm install

# Bootstrap CDK (first time only)
cdk bootstrap

# Deploy authentication stack (if not already deployed)
cdk deploy GenAIRagAuthStack

# Deploy API stack
cdk deploy GenAIRagApiStack
```

### 3. Verify Deployment

After deployment, you should see outputs including:
- API Gateway URL
- API Gateway ID
- Lambda function ARNs

Test the health endpoint:
```bash
curl https://your-api-id.execute-api.region.amazonaws.com/dev/health
```

## Configuration

### Security Configuration

The API includes several security features:

1. **JWT Token Validation**: Custom authorizer validates Cognito JWT tokens
2. **Input Sanitization**: All user inputs are sanitized and validated
3. **Rate Limiting**: API Gateway throttling (100 req/sec, 200 burst)
4. **Security Headers**: Comprehensive security headers on all responses
5. **WAF Protection**: Web Application Firewall (production only)

### Environment Variables

The Lambda functions use these environment variables:

**Auth Lambda:**
- `COGNITO_USER_POOL_ID`: Set automatically from auth stack
- `COGNITO_CLIENT_ID`: Set automatically from auth stack
- `COGNITO_REGION`: Set automatically
- `STAGE`: Deployment stage (dev/prod)
- `LOG_LEVEL`: Logging level (INFO/DEBUG)

**Query Lambda:**
- `STAGE`: Deployment stage (dev/prod)
- `LOG_LEVEL`: Logging level (INFO/DEBUG)

## Testing

### Unit Tests

```bash
# Test individual Lambda functions
cd backend/lambda/auth
npm test

cd ../query
npm test
```

### Integration Tests

```bash
# Test API endpoints with authentication
curl -X POST https://your-api-id.execute-api.region.amazonaws.com/dev/query \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-jwt-token" \
  -d '{"question": "What is AWS?"}'
```

## Monitoring

### CloudWatch Logs

Lambda function logs are available in CloudWatch:
- `/aws/lambda/rag-auth-dev`
- `/aws/lambda/rag-query-dev`

### Metrics

Monitor these key metrics:
- API Gateway request count and latency
- Lambda function duration and errors
- Custom authorizer cache hit rate
- WAF blocked requests (production)

### Alarms

Consider setting up CloudWatch alarms for:
- High error rates (>5%)
- High latency (>5 seconds)
- Throttling events
- Lambda function failures

## Troubleshooting

### Common Issues

1. **"Invalid token" errors**
   - Verify Cognito configuration
   - Check token expiration
   - Validate OAuth provider setup

2. **CORS errors**
   - Verify allowed origins in API Gateway
   - Check preflight OPTIONS handling

3. **Lambda timeout errors**
   - Increase timeout in CDK configuration
   - Optimize function performance

4. **Permission errors**
   - Verify IAM roles and policies
   - Check Lambda execution role permissions

### Debug Mode

Enable debug logging:
```bash
# Set LOG_LEVEL to DEBUG in Lambda environment variables
aws lambda update-function-configuration \
  --function-name rag-query-dev \
  --environment Variables='{LOG_LEVEL=DEBUG,STAGE=dev}'
```

## Security Considerations

### Production Deployment

For production deployment:

1. **Restrict CORS origins** to your actual domain
2. **Enable WAF** protection (automatically enabled for prod stage)
3. **Use custom domain** with SSL certificate
4. **Enable API Gateway logging** and monitoring
5. **Implement proper secret management** for OAuth credentials
6. **Set up backup and disaster recovery**

### Security Best Practices

1. **Rotate OAuth credentials** regularly
2. **Monitor for suspicious activity** in CloudWatch
3. **Keep dependencies updated** for security patches
4. **Use least privilege** IAM policies
5. **Enable AWS CloudTrail** for audit logging

## Next Steps

After successful deployment:

1. **Configure frontend** to use the API Gateway URL
2. **Set up knowledge base** infrastructure (OpenSearch, S3)
3. **Implement Bedrock integration** for AI responses
4. **Add comprehensive monitoring** and alerting
5. **Set up CI/CD pipeline** for automated deployments

## Support

For issues or questions:
1. Check CloudWatch logs for error details
2. Verify AWS service limits and quotas
3. Review IAM permissions and policies
4. Test with simplified requests to isolate issues