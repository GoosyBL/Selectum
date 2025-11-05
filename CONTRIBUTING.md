# Contributing to Selectum

First off, thank you for considering contributing to Selectum! It's people like you that make Selectum such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title** for the issue
* **Describe the exact steps which reproduce the problem**
* **Provide specific examples to demonstrate the steps**
* **Describe the behavior you observed after following the steps**
* **Explain which behavior you expected to see instead and why**
* **Include screenshots** if possible
* **Include your environment details** (OS, Node version, AWS region, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a step-by-step description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior** and **explain which behavior you expected to see instead**
* **Explain why this enhancement would be useful**

### Pull Requests

* Fill in the required template
* Do not include issue numbers in the PR title
* Follow the JavaScript/React styleguide
* Include thoughtful comments in your code
* End all files with a newline
* Write meaningful commit messages

## Development Process

### Setting Up Your Development Environment

1. Fork the repo and create your branch from `main`
2. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. Make your changes
4. Test your changes locally
5. Push to your fork and submit a pull request

### Local Development

```bash
# Run backend locally (if using SAM local)
sam build
sam local start-api

# Run frontend
cd frontend
npm run dev
```

### Code Style

* Use 2 spaces for indentation
* Use semicolons
* Use single quotes for strings
* Use meaningful variable names
* Comment complex logic
* Keep functions small and focused

### Frontend Guidelines

* Use functional components with hooks
* Keep components under 300 lines
* Extract reusable logic into custom hooks
* Use proper prop types
* Handle loading and error states
* Make components responsive

### Backend Guidelines

* Keep Lambda functions focused on single responsibility
* Handle errors properly with try-catch
* Return proper HTTP status codes
* Validate input data
* Use environment variables for configuration
* Log important events for debugging

### Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

Examples:
```
Add interview session management feature

- Create new session table in DynamoDB
- Add session CRUD operations
- Implement frontend session view
- Update documentation

Closes #123
```

### Testing

* Write tests for new features
* Ensure all tests pass before submitting PR
* Maintain or improve code coverage
* Test both happy path and edge cases

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## Project Structure

```
selectum/
├── backend/              # Lambda functions and API
│   ├── functions/       # Individual function handlers
│   └── tests/           # Backend tests
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API services
│   │   └── tests/       # Frontend tests
│   └── public/          # Static assets
└── docs/                # Documentation
```

## Documentation

* Update the README.md if you change functionality
* Add JSDoc comments to functions
* Update ARCHITECTURE.md if you change system design
* Create documentation for new features

## Release Process

Maintainers will handle releases. The process includes:

1. Update version in package.json files
2. Update CHANGELOG.md
3. Create a release tag
4. Deploy to production

## Questions?

Feel free to create an issue with the `question` label if you need help or clarification.

## Recognition

Contributors will be recognized in:
* The project README
* Release notes
* The contributors page

Thank you for contributing to Selectum! 🎉
