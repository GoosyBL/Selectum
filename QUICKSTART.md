# Selectum - Quick Start Guide

Get Selectum up and running in under 30 minutes!

## Prerequisites Checklist

- [ ] AWS Account (personal or work)
- [ ] AWS CLI installed
- [ ] AWS SAM CLI installed  
- [ ] Node.js 18+ installed
- [ ] npm installed

## Step 1: Install Prerequisites

### AWS CLI

**macOS:**
```bash
brew install awscli
```

**Windows:**
Download from https://aws.amazon.com/cli/

**Linux:**
```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

Verify: `aws --version`

### AWS SAM CLI

**macOS:**
```bash
brew install aws-sam-cli
```

**Windows/Linux:**
Follow https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html

Verify: `sam --version`

## Step 2: Configure AWS Credentials

```bash
aws configure
```

You'll need:
- **AWS Access Key ID**: From AWS Console → IAM → Users → Security Credentials
- **AWS Secret Access Key**: Same location
- **Default region**: `us-east-1` (recommended)
- **Output format**: `json`

## Step 3: Clone and Install

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/selectum.git
cd selectum

# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

## Step 4: Deploy Backend to AWS

```bash
# Build the application
sam build

# Deploy with guided setup
sam deploy --guided
```

Answer the prompts:
- **Stack Name**: Press Enter (uses "selectum")
- **AWS Region**: Press Enter (uses "us-east-1")
- **Confirm changes**: `Y`
- **Allow IAM role creation**: `Y`
- **Disable rollback**: `N`
- **Save config**: `Y`

⏱️ This takes 5-10 minutes. **Don't close the terminal!**

## Step 5: Save Your API Endpoint

After deployment, you'll see output like:

```
Outputs
-------------------------------------------------------------------
Key                 ApiEndpoint
Value               https://abc123xyz.execute-api.us-east-1.amazonaws.com/Prod/
```

**Copy this URL!** You need it in the next step.

## Step 6: Configure Frontend

```bash
cd frontend
echo "VITE_API_URL=https://your-api-endpoint-here" > .env
```

Replace `https://your-api-endpoint-here` with your actual endpoint from Step 5.

Example:
```bash
echo "VITE_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/Prod" > .env
```

## Step 7: Run Selectum

```bash
# Make sure you're in the frontend directory
npm run dev
```

🎉 **Selectum will open at http://localhost:5173**

## Step 8: Add Sample Data

1. Go to **Competencies** tab
2. Add competencies: "Agile", "Leadership", "Python", etc.
3. Go to **Questions** tab
4. Create questions and tag with competencies
5. Go to **Job Profiles** tab
6. Create a profile (e.g., "Scrum Master")
7. Go to **Suggestions** tab
8. See matched questions!

## Troubleshooting

### "aws: command not found"
➜ Install AWS CLI (Step 1)

### "sam: command not found"  
➜ Install SAM CLI (Step 1)

### "Unable to locate credentials"
➜ Run `aws configure` (Step 2)

### Deployment fails with "Access Denied"
➜ Your AWS user needs permissions. Ask admin for:
- CloudFormation full access
- Lambda full access
- DynamoDB full access
- API Gateway full access
- IAM role creation

### Frontend can't connect to API
➜ Check:
1. `.env` file has correct API endpoint
2. URL includes `/Prod` at the end
3. Restart dev server: `npm run dev`

### CORS errors
➜ Redeploy backend: `sam build && sam deploy`

## What's Next?

- ✅ Add your organization's competencies
- ✅ Build your question bank
- ✅ Create job profiles
- ✅ Generate interview guides
- ✅ Share with your team!

## Updating Selectum

**Backend changes:**
```bash
sam build && sam deploy
```

**Frontend changes:**
The dev server auto-reloads. For production:
```bash
npm run build
```

## Cost Monitoring

Check AWS Console → Billing → Bills

Expected cost: **$0-10/month** for MVP testing

Free tier includes:
- 1M Lambda requests/month
- 25GB DynamoDB storage
- 1M API Gateway requests (first year)

## Getting Help

- Check [README.md](README.md) for full documentation
- Review [ARCHITECTURE.md](ARCHITECTURE.md) for system design
- Create an [Issue](https://github.com/YOUR-USERNAME/selectum/issues)

---

**Welcome to Selectum!** 🚀 Making recruitment smarter, one question at a time.
