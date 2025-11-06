# Selectum Backend Fix

This package contains the corrected Lambda function files that were missing from your backend deployment.

## The Problem

Your deployed Lambda functions were returning 502 errors because the actual function code files were missing. The SAM template expected files at `backend/functions/*.js` but they didn't exist.

## What's Included

- `functions/utils.js` - Response utilities with proper CORS headers
- `functions/dynamodb.js` - DynamoDB client wrapper
- `functions/questions.js` - All question CRUD operations
- `functions/competencies.js` - Competency management
- `functions/jobProfiles.js` - Job profile management  
- `functions/suggestions.js` - Smart matching algorithm

## Installation

### Step 1: Extract to Your Project

Extract this archive and copy the `backend` folder contents to your Selectum project:

```powershell
# From your Selectum project root
Copy-Item -Path "path\to\extracted\backend\functions\*" -Destination "backend\functions\" -Recurse -Force
```

Or manually:
1. Extract the zip file
2. Copy all files from `backend/functions/` 
3. Paste them into your project's `backend/functions/` directory

### Step 2: Verify Package Dependencies

Make sure your `backend/package.json` includes these dependencies:

```json
{
  "dependencies": {
    "@aws-sdk/client-dynamodb": "^3.490.0",
    "@aws-sdk/lib-dynamodb": "^3.490.0",
    "uuid": "^9.0.1"
  }
}
```

If not, add them:

```powershell
cd backend
npm install @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb uuid
```

### Step 3: Rebuild and Redeploy

```powershell
# From project root
sam build
sam deploy --region eu-west-2
```

This will take 5-10 minutes.

### Step 4: Test Your API

After deployment completes, test the endpoints:

```powershell
# Test competencies endpoint
Invoke-WebRequest -Uri "https://9ik5kkjevj.execute-api.eu-west-2.amazonaws.com/Prod/competencies"

# Test questions endpoint  
Invoke-WebRequest -Uri "https://9ik5kkjevj.execute-api.eu-west-2.amazonaws.com/Prod/questions"
```

You should now see JSON responses instead of errors!

### Step 5: Refresh Your Frontend

Stop and restart your React app:

```powershell
# In frontend directory
# Press Ctrl+C to stop
npm start
```

## What This Fixes

✅ CORS errors - All responses now include proper CORS headers
✅ 502 Bad Gateway errors - Lambda functions now exist and work
✅ "<!DOCTYPE" errors - API returns JSON instead of error pages
✅ Smart matching algorithm - Suggestions endpoint fully functional

## File Structure

```
backend/
└── functions/
    ├── utils.js           - Response helpers with CORS
    ├── dynamodb.js        - Database client
    ├── questions.js       - 5 functions (list, get, create, update, delete)
    ├── competencies.js    - 3 functions (list, create, delete)
    ├── jobProfiles.js     - 5 functions (list, get, create, update, delete)
    └── suggestions.js     - 1 function (get suggestions with scoring)
```

## Troubleshooting

**Issue: Still getting 502 errors after redeploying**
- Check CloudWatch Logs: `aws logs tail /aws/lambda/selectum-ListCompetenciesFunction --follow --region eu-west-2`
- Verify the functions directory exists: `ls backend/functions/`
- Make sure package.json has the required dependencies

**Issue: CORS errors persist**
- Verify `utils.js` has the correct CORS headers
- Clear your browser cache
- Check API Gateway CORS settings in AWS Console

**Issue: Functions not found during build**
- Verify files are in `backend/functions/` not `backend/src/functions/`
- Run `sam build --debug` to see detailed error messages

## Need Help?

If issues persist:
1. Check CloudWatch Logs for Lambda errors
2. Verify all files were copied correctly
3. Ensure you're deploying to the same region (eu-west-2)
4. Check the AWS Console to see if functions deployed

---

After deploying these fixes, your Selectum app should be fully functional! 🎉
