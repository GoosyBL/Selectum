# Recruitment Tool - Deployment Guide

## Overview
This guide will walk you through deploying the Recruitment Tool to AWS using a serverless architecture. The application consists of:
- React frontend
- AWS Lambda backend functions
- DynamoDB database tables
- API Gateway for REST API

## Prerequisites

Before you begin, ensure you have:

1. **AWS Account** - Personal or work AWS account with administrative access
2. **AWS CLI** - Version 2.x or higher
3. **AWS SAM CLI** - For deploying serverless applications
4. **Node.js** - Version 18.x or higher
5. **npm** - Comes with Node.js

## Step 1: Install Required Tools

### Install AWS CLI

**macOS:**
```bash
brew install awscli
```

**Windows:**
Download from: https://aws.amazon.com/cli/

**Linux:**
```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

Verify installation:
```bash
aws --version
```

### Install AWS SAM CLI

**macOS:**
```bash
brew tap aws/tap
brew install aws-sam-cli
```

**Windows:**
Download from: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html

**Linux:**
```bash
wget https://github.com/aws/aws-sam-cli/releases/latest/download/aws-sam-cli-linux-x86_64.zip
unzip aws-sam-cli-linux-x86_64.zip -d sam-installation
sudo ./sam-installation/install
```

Verify installation:
```bash
sam --version
```

### Install Node.js

Download from: https://nodejs.org/
Choose the LTS (Long Term Support) version.

Verify installation:
```bash
node --version
npm --version
```

## Step 2: Configure AWS Credentials

You need to configure your AWS credentials so the CLI can access your AWS account.

### Get Your AWS Access Keys

1. Log in to AWS Console
2. Go to IAM (Identity and Access Management)
3. Click on "Users" in the left sidebar
4. Click on your username (or create a new user)
5. Go to "Security credentials" tab
6. Click "Create access key"
7. Choose "Command Line Interface (CLI)"
8. Note down your:
   - Access Key ID
   - Secret Access Key

### Configure AWS CLI

Run this command and follow the prompts:
```bash
aws configure
```

You'll be asked for:
- **AWS Access Key ID**: [Paste your Access Key ID]
- **AWS Secret Access Key**: [Paste your Secret Access Key]
- **Default region name**: `us-east-1` (or your preferred region)
- **Default output format**: `json`

Verify configuration:
```bash
aws sts get-caller-identity
```

This should show your AWS account details.

## Step 3: Prepare the Application

Navigate to the recruitment-tool directory where you extracted the files:

```bash
cd recruitment-tool
```

### Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### Build the Backend for Deployment

The backend code is ready to deploy as-is. AWS SAM will package it automatically.

## Step 4: Deploy to AWS

### Deploy the Backend Infrastructure

From the `recruitment-tool` directory:

```bash
sam build --template infrastructure/template.yaml

sam deploy \
  --template-file .aws-sam/build/template.yaml \
  --stack-name recruitment-tool \
  --capabilities CAPABILITY_IAM \
  --region us-east-1 \
  --resolve-s3
```

**What this does:**
1. Builds your Lambda function code
2. Creates an S3 bucket for deployment artifacts
3. Creates DynamoDB tables
4. Deploys Lambda functions
5. Creates API Gateway

**Expected output:**
The deployment will take 2-5 minutes. When complete, you'll see:
```
Successfully created/updated stack - recruitment-tool in us-east-1
```

### Get Your API Endpoint

After deployment, get your API endpoint URL:

```bash
aws cloudformation describe-stacks \
  --stack-name recruitment-tool \
  --query 'Stacks[0].Outputs[?OutputKey==`ApiEndpoint`].OutputValue' \
  --output text
```

**Save this URL!** It will look like:
```
https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod
```

## Step 5: Configure and Deploy Frontend

### Update Frontend Configuration

Navigate to the frontend directory:
```bash
cd frontend
```

Create a `.env` file:
```bash
echo "REACT_APP_API_URL=YOUR_API_ENDPOINT_HERE" > .env
```

Replace `YOUR_API_ENDPOINT_HERE` with the API endpoint URL from Step 4.

Example:
```bash
echo "REACT_APP_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod" > .env
```

### Install Frontend Dependencies

```bash
npm install
```

### Build the Frontend

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deploy Frontend to S3 (Optional - For Web Hosting)

If you want to host the frontend on AWS:

#### Create an S3 Bucket for Static Website Hosting

```bash
aws s3 mb s3://recruitment-tool-frontend-YOUR-UNIQUE-NAME --region us-east-1
```

Replace `YOUR-UNIQUE-NAME` with something unique (S3 bucket names must be globally unique).

#### Enable Static Website Hosting

```bash
aws s3 website s3://recruitment-tool-frontend-YOUR-UNIQUE-NAME \
  --index-document index.html \
  --error-document index.html
```

#### Upload Build Files

```bash
cd build
aws s3 sync . s3://recruitment-tool-frontend-YOUR-UNIQUE-NAME --acl public-read
```

#### Make Bucket Public

Create a file named `bucket-policy.json`:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::recruitment-tool-frontend-YOUR-UNIQUE-NAME/*"
    }
  ]
}
```

Apply the policy:
```bash
aws s3api put-bucket-policy \
  --bucket recruitment-tool-frontend-YOUR-UNIQUE-NAME \
  --policy file://bucket-policy.json
```

#### Access Your Application

Your app will be available at:
```
http://recruitment-tool-frontend-YOUR-UNIQUE-NAME.s3-website-us-east-1.amazonaws.com
```

### OR Run Frontend Locally

If you prefer to run the frontend on your local machine:

```bash
cd frontend
npm start
```

The application will open at `http://localhost:3000`

## Step 6: Test Your Application

1. Open your application (either the S3 URL or localhost:3000)
2. Create some competencies:
   - Click "Competencies" in the sidebar
   - Add competencies like "Agile Methodology", "Team Leadership", "Technical Communication"
3. Create interview questions:
   - Click "Questions" in the sidebar
   - Add questions and tag them with competencies
4. Create a job profile:
   - Click "Job Profiles" in the sidebar
   - Create a profile like "Scrum Master" with relevant competencies
5. View suggested questions:
   - Click "View Questions" on your job profile
   - See the AI-ranked suggestions!

## Step 7: Seed with Sample Data (Optional)

To quickly populate your database with sample data, you can use the AWS CLI:

```bash
# Get your table name
aws dynamodb list-tables

# Add a sample competency
aws dynamodb put-item \
    --table-name RecruitmentTool-Competencies \
    --item '{
        "id": {"S": "comp-1"},
        "name": {"S": "Agile Methodology"},
        "description": {"S": "Understanding of agile principles and practices"},
        "createdAt": {"S": "2024-01-01T00:00:00.000Z"},
        "updatedAt": {"S": "2024-01-01T00:00:00.000Z"}
    }'
```

Or simply use the web interface to add data!

## Monitoring and Costs

### View Your Resources

**DynamoDB Tables:**
```bash
aws dynamodb list-tables
```

**Lambda Functions:**
```bash
aws lambda list-functions --query 'Functions[?contains(FunctionName, `RecruitmentTool`)].FunctionName'
```

**API Gateway:**
```bash
aws apigateway get-rest-apis --query 'items[?name==`RecruitmentTool-API`]'
```

### Estimated Costs

With AWS Free Tier (first 12 months):
- **DynamoDB**: 25 GB storage, 25 read/write capacity units (FREE)
- **Lambda**: 1M requests, 400,000 GB-seconds compute time (FREE)
- **API Gateway**: 1M API calls (FREE)
- **S3**: 5 GB storage, 20,000 GET requests (FREE)

After free tier or for moderate usage:
- Approximately **$5-10/month** for light usage
- DynamoDB is pay-per-request (no minimum charges)
- Lambda charges only when functions run

### View CloudWatch Logs

To see Lambda function logs:
```bash
aws logs tail /aws/lambda/RecruitmentTool-Api --follow
```

## Troubleshooting

### Issue: "Access Denied" Error

**Solution:** Check your AWS credentials:
```bash
aws sts get-caller-identity
```

Ensure your IAM user has the necessary permissions.

### Issue: SAM Deploy Fails

**Solution:** Make sure you're in the correct directory:
```bash
cd recruitment-tool
ls infrastructure/template.yaml  # Should exist
```

### Issue: Frontend Can't Connect to API

**Solution:** 
1. Check your `.env` file has the correct API URL
2. Verify CORS is enabled (it should be by default)
3. Check browser console for errors
4. Verify API Gateway is deployed:
   ```bash
   aws apigateway get-rest-apis
   ```

### Issue: DynamoDB Table Not Found

**Solution:** Verify tables were created:
```bash
aws dynamodb list-tables
```

You should see:
- RecruitmentTool-Questions
- RecruitmentTool-Competencies
- RecruitmentTool-JobProfiles

### Issue: Lambda Function Errors

**Solution:** Check CloudWatch logs:
```bash
aws logs tail /aws/lambda/RecruitmentTool-Api --since 1h
```

## Updating the Application

### Update Backend Code

1. Make changes to `backend/index.js`
2. Redeploy:
   ```bash
   sam build --template infrastructure/template.yaml
   sam deploy --template-file .aws-sam/build/template.yaml --stack-name recruitment-tool --capabilities CAPABILITY_IAM --region us-east-1 --resolve-s3
   ```

### Update Frontend Code

1. Make changes to frontend source files
2. Rebuild:
   ```bash
   cd frontend
   npm run build
   ```
3. If hosting on S3:
   ```bash
   cd build
   aws s3 sync . s3://recruitment-tool-frontend-YOUR-UNIQUE-NAME --acl public-read
   ```

## Cleanup / Deletion

To delete all AWS resources and avoid charges:

```bash
# Delete CloudFormation stack (Lambda, API Gateway, DynamoDB)
aws cloudformation delete-stack --stack-name recruitment-tool

# Delete S3 bucket (if created)
aws s3 rb s3://recruitment-tool-frontend-YOUR-UNIQUE-NAME --force
```

**Note:** DynamoDB tables will be permanently deleted. Make sure to export your data first if needed!

## Next Steps

Now that your MVP is running:
1. Add more questions and competencies
2. Create job profiles for your common roles
3. Test the question matching algorithm
4. Gather feedback from your team
5. Build your business case for Claude API integration!

## Getting Help

If you encounter issues:
1. Check the CloudWatch logs
2. Verify all prerequisites are installed
3. Ensure AWS credentials are configured correctly
4. Review the Troubleshooting section above

## Migration to Work AWS Account

When you're ready to move to your work AWS account:

1. Export your data from DynamoDB:
   ```bash
   aws dynamodb scan --table-name RecruitmentTool-Questions > questions.json
   aws dynamodb scan --table-name RecruitmentTool-Competencies > competencies.json
   aws dynamodb scan --table-name RecruitmentTool-JobProfiles > profiles.json
   ```

2. Configure AWS CLI with work credentials:
   ```bash
   aws configure --profile work
   ```

3. Deploy to work account:
   ```bash
   sam deploy --template-file .aws-sam/build/template.yaml \
     --stack-name recruitment-tool \
     --capabilities CAPABILITY_IAM \
     --region us-east-1 \
     --resolve-s3 \
     --profile work
   ```

4. Import your data into the new tables

5. Update frontend `.env` with new API endpoint

6. Redeploy frontend

All done! You now have a fully functional recruitment tool running on AWS serverless infrastructure.
