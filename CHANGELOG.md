# Changelog

All notable changes to Selectum will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-11-05

### Added
- Initial release of Selectum
- Question bank management system
  - Create, read, update, delete questions
  - Tag questions with multiple competencies
  - Assign seniority levels (Junior, Mid, Senior, Lead, Principal)
  - Add interviewer guidance notes
- Competency library
  - Create and manage competencies
  - Organize by categories
  - Add descriptions
- Job profile builder
  - Define role titles and descriptions
  - Select required competencies
  - Set target seniority levels
  - Department categorization
- Smart question matching algorithm
  - Seniority level matching (up to 40 points)
  - Competency overlap scoring (up to 60 points)
  - Relevance ranking (0-100 scale)
  - Visual relevance badges (High/Medium/Low)
- Interview guide export
  - Select relevant questions
  - Export as text file
  - Include interviewer notes
- Serverless AWS architecture
  - 14 Lambda functions for API operations
  - DynamoDB for data storage
  - API Gateway for REST endpoints
  - Infrastructure as Code with AWS SAM
- Modern React frontend
  - Responsive design
  - Tab-based navigation
  - Modal dialogs for CRUD operations
  - Professional UI with gradients and animations
- Complete documentation
  - README with feature overview
  - Quick Start deployment guide
  - Architecture documentation
  - Sample data examples
  - Contributing guidelines

### Technical Details
- Node.js 18 runtime for Lambda functions
- React 18 with Vite build tool
- DynamoDB on-demand billing mode
- CORS-enabled API Gateway
- MIT License

## [Unreleased]

### Planned for v1.1.0
- Interview session management
- Real-time candidate note-taking
- Question effectiveness rating system
- Basic analytics dashboard

### Planned for v2.0.0
- Claude AI integration for question generation
- Team collaboration features
- Advanced analytics and reporting
- Export to multiple formats (PDF, DOCX)
- Multi-language support

### Planned for v3.0.0
- ATS system integrations
- Mobile application (React Native)
- Video interview integration
- Advanced search and filtering
- Role-based access control
- Multi-tenancy support

---

For migration notes and breaking changes, see [MIGRATION.md](MIGRATION.md)
