# Getting Started with Your Recruitment Tool

Congratulations! You now have a complete serverless recruitment tool. This guide will help you get it deployed quickly.

## What You Have

A complete web application with:
- ✅ React frontend (beautiful, responsive UI)
- ✅ AWS Lambda backend (serverless, scalable)
- ✅ DynamoDB database (NoSQL, pay-per-use)
- ✅ API Gateway (RESTful API)
- ✅ Full CRUD operations for questions, competencies, and job profiles
- ✅ Smart question matching algorithm
- ✅ Export functionality

## 5-Minute Quickstart

### Step 1: Prerequisites Check
```bash
# Check if you have these installed:
aws --version          # Should be 2.x+
sam --version          # Should be 1.x+
node --version         # Should be 18.x+
```

If any are missing, see [DEPLOYMENT.md](DEPLOYMENT.md) for installation instructions.

### Step 2: Configure AWS
```bash
aws configure
# Enter your AWS Access Key ID
# Enter your AWS Secret Access Key
# Enter region: us-east-1
# Enter format: json
```

### Step 3: Deploy Backend
```bash
cd recruitment-tool

sam build --template infrastructure/template.yaml

sam deploy \
  --template-file .aws-sam/build/template.yaml \
  --stack-name recruitment-tool \
  --capabilities CAPABILITY_IAM \
  --region us-east-1 \
  --resolve-s3
```

⏱️ This takes 3-5 minutes. Go grab a coffee!

### Step 4: Get Your API URL
```bash
aws cloudformation describe-stacks \
  --stack-name recruitment-tool \
  --query 'Stacks[0].Outputs[?OutputKey==`ApiEndpoint`].OutputValue' \
  --output text
```

**Save this URL!** You'll need it in the next step.

### Step 5: Configure Frontend
```bash
cd frontend

# Replace YOUR_API_URL with the URL from Step 4
echo "REACT_APP_API_URL=YOUR_API_URL" > .env

npm install
```

### Step 6: Run the App
```bash
npm start
```

🎉 Your app should open at http://localhost:3000

## First Steps in the Application

### 1. Create Competencies (2 minutes)
Click "Competencies" in the sidebar and add:
- Agile Methodology
- Team Leadership  
- Technical Communication
- Software Development
- Problem Solving

### 2. Add Questions (5 minutes)
Click "Questions" and add a few interview questions:
- Tag each with relevant competencies
- Set appropriate seniority levels
- Add interviewer notes if helpful

### 3. Create a Job Profile (2 minutes)
Click "Job Profiles" and create one:
- Enter a job title (e.g., "Scrum Master")
- Select required competencies
- Set target seniority level
- Add a description

### 4. Get Question Suggestions (1 minute)
- Click "View Questions" on your job profile
- See the smart-ranked suggestions!
- Select questions and export your interview guide

**Total time: ~15 minutes to fully functional recruitment tool!**

## What's Next?

### Immediately Useful
- Start adding your real interview questions
- Build profiles for your open roles
- Use the tool for actual interviews
- Gather feedback from your team

### Prepare Your Business Case
While using the MVP, document:
- Time saved in interview preparation
- Quality of suggested questions
- Team feedback
- Use cases where AI would help even more

This data will support your business case for Claude API integration!

## Key Files Reference

```
recruitment-tool/
├── README.md                    # Project overview
├── docs/
│   ├── DEPLOYMENT.md           # Complete deployment guide
│   ├── QUICK-REFERENCE.md      # Command cheat sheet
│   ├── SAMPLE-DATA.md          # Test data examples
│   └── GETTING-STARTED.md      # This file
├── frontend/                    # React application
│   ├── src/App.js              # Main UI components
│   ├── package.json            # Dependencies
│   └── .env                    # API configuration (create this)
├── backend/
│   └── index.js                # Lambda function code
└── infrastructure/
    └── template.yaml           # AWS resources definition
```

## Common First-Time Issues

### "Access Denied" Error
- **Fix:** Run `aws configure` again with correct credentials
- **Verify:** `aws sts get-caller-identity` should show your account

### "Frontend Can't Connect"
- **Fix:** Check your `.env` file has the correct API URL
- **Verify:** The URL should start with `https://` and end with `/prod`

### "SAM Deploy Fails"
- **Fix:** Make sure you're in the `recruitment-tool` directory
- **Verify:** `ls infrastructure/template.yaml` should show the file

### Need More Help?
- See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed troubleshooting
- Check [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for command examples
- Review AWS CloudWatch logs for backend errors

## Production Deployment (Optional)

Want to host the frontend on AWS instead of running locally?

```bash
# Create S3 bucket
aws s3 mb s3://recruitment-tool-YOUR-NAME

# Build and upload
cd frontend
npm run build
cd build
aws s3 sync . s3://recruitment-tool-YOUR-NAME --acl public-read

# Enable website hosting
aws s3 website s3://recruitment-tool-YOUR-NAME \
  --index-document index.html
```

See [DEPLOYMENT.md](DEPLOYMENT.md) Section 5 for complete instructions.

## Cost Expectations

### Free Tier (First 12 Months)
- Everything should be FREE for light usage
- DynamoDB: 25 GB free
- Lambda: 1M requests free  
- API Gateway: 1M calls free

### After Free Tier
- Typical cost: $5-10/month for light-moderate usage
- All services are pay-per-use (no fixed costs!)

## Getting Support

### Self-Service Resources
1. [DEPLOYMENT.md](DEPLOYMENT.md) - Complete deployment guide
2. [QUICK-REFERENCE.md](QUICK-REFERENCE.md) - Command cheat sheet
3. [SAMPLE-DATA.md](SAMPLE-DATA.md) - Example data to test with
4. AWS Console CloudWatch Logs - For debugging

### AWS Documentation
- [AWS SAM Documentation](https://docs.aws.amazon.com/serverless-application-model/)
- [DynamoDB Documentation](https://docs.aws.amazon.com/dynamodb/)
- [Lambda Documentation](https://docs.aws.amazon.com/lambda/)

## Cleaning Up

If you want to delete everything later:

```bash
# Delete the CloudFormation stack
aws cloudformation delete-stack --stack-name recruitment-tool

# Delete S3 bucket (if created)
aws s3 rb s3://recruitment-tool-YOUR-NAME --force
```

**Warning:** This permanently deletes all your data!

## Ready to Deploy?

Follow the 6 steps above and you'll have your recruitment tool running in about 15 minutes!

Need the detailed version? See [DEPLOYMENT.md](DEPLOYMENT.md)

---

**Questions or issues?** Document them and we can iterate together to make this even better!

Happy recruiting! 🚀
