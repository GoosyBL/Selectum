# Quick Reference - AWS Setup Commands

## Essential Commands Cheat Sheet

### Initial Setup (One Time)

```bash
# Install AWS CLI (macOS)
brew install awscli

# Install AWS SAM CLI (macOS)
brew tap aws/tap
brew install aws-sam-cli

# Configure AWS credentials
aws configure
# Enter: Access Key ID, Secret Access Key, Region (us-east-1), Format (json)

# Verify configuration
aws sts get-caller-identity
```

### Deploy Backend (First Time)

```bash
cd recruitment-tool

# Build and deploy
sam build --template infrastructure/template.yaml

sam deploy \
  --template-file .aws-sam/build/template.yaml \
  --stack-name recruitment-tool \
  --capabilities CAPABILITY_IAM \
  --region us-east-1 \
  --resolve-s3

# Get API endpoint URL (save this!)
aws cloudformation describe-stacks \
  --stack-name recruitment-tool \
  --query 'Stacks[0].Outputs[?OutputKey==`ApiEndpoint`].OutputValue' \
  --output text
```

### Setup Frontend

```bash
cd frontend

# Create environment file with your API endpoint
echo "REACT_APP_API_URL=https://YOUR-API-ID.execute-api.us-east-1.amazonaws.com/prod" > .env

# Install dependencies
npm install

# Run locally
npm start

# OR build for production
npm run build
```

### Deploy Frontend to S3 (Optional)

```bash
# Create S3 bucket (use unique name)
aws s3 mb s3://recruitment-tool-YOUR-NAME --region us-east-1

# Enable website hosting
aws s3 website s3://recruitment-tool-YOUR-NAME \
  --index-document index.html \
  --error-document index.html

# Upload files
cd frontend/build
aws s3 sync . s3://recruitment-tool-YOUR-NAME --acl public-read

# Create bucket policy file
cat > bucket-policy.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::recruitment-tool-YOUR-NAME/*"
  }]
}
EOF

# Apply policy
aws s3api put-bucket-policy \
  --bucket recruitment-tool-YOUR-NAME \
  --policy file://bucket-policy.json

# Access at: http://recruitment-tool-YOUR-NAME.s3-website-us-east-1.amazonaws.com
```

### Update Application

```bash
# Update backend
cd recruitment-tool
sam build --template infrastructure/template.yaml
sam deploy --template-file .aws-sam/build/template.yaml \
  --stack-name recruitment-tool \
  --capabilities CAPABILITY_IAM \
  --region us-east-1 \
  --resolve-s3

# Update frontend
cd frontend
npm run build
cd build
aws s3 sync . s3://recruitment-tool-YOUR-NAME --acl public-read
```

### Monitoring

```bash
# List all tables
aws dynamodb list-tables

# Check Lambda functions
aws lambda list-functions \
  --query 'Functions[?contains(FunctionName, `RecruitmentTool`)].FunctionName'

# View Lambda logs (live tail)
aws logs tail /aws/lambda/RecruitmentTool-Api --follow

# View logs from last hour
aws logs tail /aws/lambda/RecruitmentTool-Api --since 1h

# Check API Gateway
aws apigateway get-rest-apis \
  --query 'items[?name==`RecruitmentTool-API`]'
```

### Data Management

```bash
# Export data from DynamoDB
aws dynamodb scan --table-name RecruitmentTool-Questions > questions-backup.json
aws dynamodb scan --table-name RecruitmentTool-Competencies > competencies-backup.json
aws dynamodb scan --table-name RecruitmentTool-JobProfiles > profiles-backup.json

# Add sample item to table
aws dynamodb put-item \
  --table-name RecruitmentTool-Competencies \
  --item '{
    "id": {"S": "test-1"},
    "name": {"S": "Agile Methodology"},
    "description": {"S": "Scrum, Kanban, and agile practices"},
    "createdAt": {"S": "'$(date -u +%Y-%m-%dT%H:%M:%S.000Z)'"},
    "updatedAt": {"S": "'$(date -u +%Y-%m-%dT%H:%M:%S.000Z)'"}
  }'
```

### Cleanup

```bash
# Delete everything
aws cloudformation delete-stack --stack-name recruitment-tool

# Delete S3 bucket
aws s3 rb s3://recruitment-tool-YOUR-NAME --force

# Verify deletion
aws cloudformation describe-stacks --stack-name recruitment-tool
# Should show: "Stack with id recruitment-tool does not exist"
```

### Troubleshooting

```bash
# Check if AWS CLI is configured
aws sts get-caller-identity

# Test API endpoint
curl https://YOUR-API-ID.execute-api.us-east-1.amazonaws.com/prod/competencies

# Check stack status
aws cloudformation describe-stacks \
  --stack-name recruitment-tool \
  --query 'Stacks[0].StackStatus'

# Get stack events (useful for debugging failures)
aws cloudformation describe-stack-events \
  --stack-name recruitment-tool \
  --max-items 20

# Check DynamoDB table details
aws dynamodb describe-table --table-name RecruitmentTool-Questions
```

### Switching AWS Accounts

```bash
# Configure second profile (e.g., work account)
aws configure --profile work

# Deploy to work account
sam deploy \
  --template-file .aws-sam/build/template.yaml \
  --stack-name recruitment-tool \
  --capabilities CAPABILITY_IAM \
  --region us-east-1 \
  --resolve-s3 \
  --profile work

# Use work profile for other commands
aws dynamodb list-tables --profile work
```

### Common Issues and Fixes

**Issue: "Could not resolve backend/package.json"**
```bash
# Make sure you're in the right directory
cd recruitment-tool
ls backend/package.json  # Should exist
```

**Issue: "Access Denied"**
```bash
# Check credentials
aws sts get-caller-identity
# Make sure your IAM user has necessary permissions
```

**Issue: "Stack already exists"**
```bash
# Delete and redeploy
aws cloudformation delete-stack --stack-name recruitment-tool
# Wait a few minutes, then deploy again
```

**Issue: Frontend shows CORS error**
```bash
# Check API endpoint in .env file
cat frontend/.env
# Should be: REACT_APP_API_URL=https://...amazonaws.com/prod
```

### Useful AWS Console Links

- **CloudFormation:** https://console.aws.amazon.com/cloudformation
- **DynamoDB:** https://console.aws.amazon.com/dynamodbv2
- **Lambda:** https://console.aws.amazon.com/lambda
- **API Gateway:** https://console.aws.amazon.com/apigateway
- **S3:** https://console.aws.amazon.com/s3
- **CloudWatch Logs:** https://console.aws.amazon.com/cloudwatch/home#logsV2:log-groups
- **IAM:** https://console.aws.amazon.com/iam

### Cost Monitoring

```bash
# Check current month's costs (requires Cost Explorer enabled)
aws ce get-cost-and-usage \
  --time-period Start=$(date -u -d '1 month ago' +%Y-%m-%d),End=$(date -u +%Y-%m-%d) \
  --granularity MONTHLY \
  --metrics BlendedCost
```

## Regional Settings

Default region: **us-east-1** (N. Virginia)

To use a different region, replace `us-east-1` with:
- `us-west-2` (Oregon)
- `eu-west-1` (Ireland)
- `ap-southeast-1` (Singapore)
- etc.

## Getting Help

```bash
# AWS CLI help
aws help

# SAM CLI help
sam deploy --help

# DynamoDB help
aws dynamodb help
```

---

Keep this guide handy for quick reference during deployment and maintenance!
