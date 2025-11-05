# GitHub Setup Instructions

Follow these steps to get Selectum on GitHub and start collaborating!

## Option 1: Using Git Command Line (Recommended)

### Step 1: Initialize Repository

```bash
# Navigate to the selectum directory
cd selectum

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Selectum v1.0.0 - Smart Interview Question Management"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com
2. Click the "+" icon in top right
3. Select "New repository"
4. Fill in details:
   - **Repository name**: `selectum`
   - **Description**: "Smart Interview Question Management for Modern Recruitment"
   - **Visibility**: Choose Private or Public
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 3: Link and Push

```bash
# Add GitHub as remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/selectum.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## Option 2: Using GitHub Desktop

### Step 1: Install GitHub Desktop
Download from https://desktop.github.com/

### Step 2: Add Repository

1. Open GitHub Desktop
2. File → Add Local Repository
3. Choose the `selectum` folder
4. Click "Create Repository" if prompted

### Step 3: Publish to GitHub

1. Click "Publish repository" button
2. Choose repository name: `selectum`
3. Add description: "Smart Interview Question Management"
4. Choose Private or Public
5. Uncheck "Keep this code private" if you want it public
6. Click "Publish repository"

## Option 3: Upload via GitHub Web Interface

### Step 1: Create Empty Repository

1. Go to https://github.com
2. Create new repository named `selectum`
3. **DO NOT** initialize with anything
4. Click "Create repository"

### Step 2: Upload Files

1. Click "uploading an existing file"
2. Drag the entire `selectum` folder contents
3. Add commit message: "Initial commit: Selectum v1.0.0"
4. Click "Commit changes"

## After Pushing to GitHub

### Update Repository URLs

Update the following in your repository:

1. **README.md**: Replace `YOUR-USERNAME` with your GitHub username in clone URLs
2. **CONTRIBUTING.md**: Update issue/PR links
3. **CI/CD workflows**: Update if using different branch names

### Enable GitHub Features

1. **Issues**: Settings → Features → Issues (enabled by default)
2. **Discussions**: Settings → Features → Discussions (optional)
3. **GitHub Actions**: Should be enabled automatically
4. **Branch Protection**: Settings → Branches → Add rule for `main`

### Recommended Branch Protection Rules

For `main` branch:
- ✅ Require pull request reviews before merging
- ✅ Require status checks to pass before merging
- ✅ Require branches to be up to date before merging
- ✅ Include administrators

### Create Development Branch

```bash
# Create and switch to develop branch
git checkout -b develop

# Push develop branch
git push -u origin develop
```

## GitHub Repository Settings

### General Settings

- **Description**: "Smart Interview Question Management for Modern Recruitment"
- **Website**: Add your deployed URL (optional)
- **Topics**: Add tags like:
  - `recruitment`
  - `interview-questions`
  - `aws-serverless`
  - `react`
  - `dynamodb`
  - `hr-tech`

### Secrets (for CI/CD)

If using GitHub Actions for deployment:

Settings → Secrets and variables → Actions → New repository secret

Add:
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`

**⚠️ NEVER commit AWS credentials to your repository!**

### Social Preview

1. Settings → General → Social preview
2. Upload an image (1280x640 pixels recommended)
3. Shows when sharing on social media

## Collaboration Workflow

### For Solo Development

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes, commit
git add .
git commit -m "Add new feature"

# Push and create PR
git push origin feature/new-feature
```

### For Team Development

1. **Fork** the repository (for external contributors)
2. **Clone** your fork
3. Create **feature branch**
4. Make changes and **commit**
5. **Push** to your fork
6. Create **Pull Request** to main repository

## GitHub Actions Workflows

The repository includes CI/CD workflows in `.github/workflows/`:

- **ci.yml**: Runs tests, linting, and validation on every push/PR

To enable:
1. Workflows run automatically on push/PR
2. Check Actions tab to see status
3. Fix any failing checks before merging

## Protecting Sensitive Information

Already configured in `.gitignore`:
- ✅ `.env` files
- ✅ `node_modules/`
- ✅ `.aws-sam/`
- ✅ AWS credentials
- ✅ Build artifacts

**Double-check before committing!**

## GitHub Badges

Add to README.md for visibility:

```markdown
![Build Status](https://github.com/YOUR-USERNAME/selectum/workflows/CI%2FCD%20Pipeline/badge.svg)
![License](https://img.shields.io/github/license/YOUR-USERNAME/selectum)
![Stars](https://img.shields.io/github/stars/YOUR-USERNAME/selectum?style=social)
```

## Managing Releases

When ready to release:

```bash
# Tag the release
git tag -a v1.0.0 -m "Release v1.0.0: Initial MVP"

# Push tag
git push origin v1.0.0
```

Then create a release on GitHub:
1. Go to Releases
2. Click "Create a new release"
3. Choose your tag
4. Add release notes from CHANGELOG.md
5. Attach any binaries (optional)
6. Publish release

## Next Steps

- [ ] Update README with your GitHub username
- [ ] Enable GitHub Discussions (optional)
- [ ] Set up branch protection rules
- [ ] Add topics/tags
- [ ] Create initial issues for planned features
- [ ] Invite collaborators (if team project)
- [ ] Star your own repo! ⭐

## Getting Help

- [GitHub Docs](https://docs.github.com)
- [GitHub Desktop Guide](https://docs.github.com/en/desktop)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)

---

**Welcome to GitHub!** 🎉 Your Selectum repository is ready to shine!
