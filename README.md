# Selectum

> **Smart Interview Question Management for Modern Recruitment**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![AWS](https://img.shields.io/badge/AWS-Serverless-orange.svg)](https://aws.amazon.com/serverless/)
[![React](https://img.shields.io/badge/React-18.x-61dafb.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)

**Selectum** is a serverless web application that helps recruitment teams manage interview questions, competencies, and job profiles with intelligent question matching.

## ✨ Features

- 📝 **Question Bank Management** - Create, organize, and tag interview questions
- 🎯 **Competency Framework** - Build a library of skills and competencies
- 💼 **Job Profile Builder** - Define role requirements and expectations
- 🤖 **Smart Matching Algorithm** - Get AI-powered question suggestions based on job profiles
- 📊 **Relevance Scoring** - Questions ranked by seniority and competency match (0-100 scale)
- 📄 **Interview Guide Export** - Generate ready-to-use interview guides
- ☁️ **Serverless Architecture** - Low cost, high scalability with AWS

## 🚀 Quick Start

### Prerequisites

- AWS Account
- AWS CLI installed and configured
- AWS SAM CLI installed
- Node.js 18.x or later
- npm or yarn

### Installation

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

### Deploy to AWS

```bash
# Build and deploy the backend
sam build
sam deploy --guided

# Note the API endpoint from the output
```

### Configure and Run

```bash
# Configure frontend with your API endpoint
cd frontend
echo "VITE_API_URL=https://your-api-endpoint.execute-api.us-east-1.amazonaws.com/Prod" > .env

# Start the development server
npm run dev
```

Visit `http://localhost:5173` to use Selectum!

## 📖 Documentation

- [Quick Start Guide](QUICKSTART.md) - Detailed setup instructions
- [Architecture Overview](ARCHITECTURE.md) - System design and data flows
- [Sample Data](SAMPLE_DATA.md) - Example questions and profiles
- [Contributing Guidelines](CONTRIBUTING.md) - How to contribute to Selectum

## 🏗️ Architecture

Selectum uses a modern serverless architecture:

```
React Frontend (Vite) → API Gateway → Lambda Functions → DynamoDB
```

- **Frontend**: React 18 with Vite for fast development
- **Backend**: Node.js 18 Lambda functions
- **Database**: DynamoDB (NoSQL) with on-demand billing
- **API**: REST API via AWS API Gateway
- **IaC**: AWS SAM for infrastructure management

## 💡 How It Works

### Smart Matching Algorithm

Selectum's intelligent matching engine scores questions based on:

1. **Seniority Level Match** (up to 40 points)
   - Exact match: 40 points
   - Adjacent level: 20 points
   - Two levels apart: 10 points

2. **Competency Overlap** (up to 60 points)
   - Proportional to percentage of required competencies matched

**Example**: A Senior Scrum Master role requiring "Agile, Scrum, Leadership" will highly rank questions tagged with those competencies at the Senior level.

## 🎯 Use Cases

- **Recruitment Teams** - Standardize interview processes across the organization
- **Hiring Managers** - Quickly generate relevant interview questions for open positions
- **HR Departments** - Build and maintain a competency framework
- **Talent Acquisition** - Ensure consistent, fair candidate evaluation

## 💰 Cost

Running Selectum on AWS with light usage (MVP/demo):

| Service | Free Tier | Expected Cost |
|---------|-----------|---------------|
| DynamoDB | 25 GB, 25 RCU/WCU | $0-5/month |
| Lambda | 1M requests/month | $0 |
| API Gateway | 1M requests (1st year) | $0-3/month |
| **Total** | | **$0-10/month** |

## 🔒 Security

- HTTPS-only API endpoints
- IAM-based Lambda permissions
- CORS configuration (customizable)
- No hardcoded credentials
- Environment-based configuration

**Production Recommendations**:
- Enable AWS Cognito for authentication
- Restrict CORS to specific domains
- Enable CloudTrail for audit logging
- Set up CloudWatch alarms
- Use AWS Secrets Manager for sensitive data

## 🛣️ Roadmap

### Phase 1 (Current - MVP)
- ✅ Question bank management
- ✅ Competency library
- ✅ Job profile creation
- ✅ Smart question matching
- ✅ Interview guide export

### Phase 2 (Planned)
- 🔜 Interview session management
- 🔜 Real-time candidate note-taking
- 🔜 Question rating and effectiveness tracking
- 🔜 Analytics dashboard
- 🔜 Team collaboration features

### Phase 3 (Future)
- 🔮 Claude AI integration for question generation
- 🔮 Multi-language support
- 🔮 ATS system integrations
- 🔮 Mobile app (React Native)
- 🔮 Advanced reporting and insights

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [AWS Serverless Application Model (SAM)](https://aws.amazon.com/serverless/sam/)
- UI inspired by modern recruitment platforms
- Matching algorithm designed for recruitment best practices

## 📧 Contact

- Create an [Issue](https://github.com/YOUR-USERNAME/selectum/issues)
- Start a [Discussion](https://github.com/YOUR-USERNAME/selectum/discussions)

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

**Selectum** - Making recruitment smarter, one question at a time.
