# How to Push BookShelf to GitHub

Follow these steps to push your project to GitHub.

## Step 1: Create a GitHub Account (if you don't have one)

1. Go to [github.com](https://github.com)
2. Sign up for a free account
3. Verify your email address

## Step 2: Create a New Repository on GitHub

1. Log in to GitHub
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `bookstore-app` (or any name you prefer)
   - **Description**: "Full-stack e-commerce bookstore application built with MERN stack"
   - **Visibility**: Choose **Public** (so recruiters can see it) or **Private**
   - **DO NOT** check "Initialize with README" (we already have one)
   - **DO NOT** add .gitignore or license (we already have them)
5. Click **"Create repository"**

## Step 3: Initialize Git in Your Project

Open your terminal/command prompt and navigate to your project folder:

```bash
cd "c:\Users\Raghu Poojary\OneDrive\Desktop\Bookshelf\bookStoreApp"
```

### Initialize Git Repository

```bash
git init
```

### Add All Files

```bash
git add .
```

### Create Initial Commit

```bash
git commit -m "Initial commit: BookShelf e-commerce bookstore application"
```

## Step 4: Connect to GitHub and Push

### Add GitHub Remote

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/bookstore-app.git
```

**Example:**
```bash
git remote add origin https://github.com/raghupoojary/bookstore-app.git
```

### Rename Branch to Main (if needed)

```bash
git branch -M main
```

### Push to GitHub

```bash
git push -u origin main
```

You'll be prompted for your GitHub username and password. Use a **Personal Access Token** instead of your password (see Step 5).

## Step 5: Create Personal Access Token (Required)

GitHub requires a Personal Access Token instead of password:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **"Generate new token (classic)"**
3. Give it a name: `bookstore-app`
4. Select scopes: Check **"repo"** (this gives full control of private repositories)
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't see it again!)

When pushing, use:
- **Username**: Your GitHub username
- **Password**: Paste the Personal Access Token

## Step 6: Verify Upload

1. Go to your GitHub repository page
2. Refresh the page
3. You should see all your files uploaded!

## Troubleshooting

### If you get "remote origin already exists" error:

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/bookstore-app.git
```

### If you get authentication errors:

1. Make sure you're using Personal Access Token, not password
2. Check that the repository URL is correct
3. Try using SSH instead (see alternative method below)

### If files are too large:

Make sure `.gitignore` is working properly. Large files like `node_modules` should not be uploaded.

## Alternative: Using GitHub Desktop (Easier Method)

If you prefer a GUI:

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Install and sign in with your GitHub account
3. Click **"File" → "Add Local Repository"**
4. Select your project folder
5. Click **"Publish repository"**
6. Choose your GitHub account and repository name
7. Click **"Publish Repository"**

## Alternative: Using SSH (More Secure)

If you want to use SSH instead of HTTPS:

1. Generate SSH key (if you don't have one):
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. Add SSH key to GitHub:
   - Copy your public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to GitHub → Settings → SSH and GPG keys → New SSH key
   - Paste your key and save

3. Use SSH URL instead:
```bash
git remote add origin git@github.com:YOUR_USERNAME/bookstore-app.git
```

## Quick Command Summary

```bash
# Navigate to project folder
cd "c:\Users\Raghu Poojary\OneDrive\Desktop\Bookshelf\bookStoreApp"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: BookShelf e-commerce bookstore application"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/bookstore-app.git

# Rename branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## After Pushing

1. **Add screenshots**: Upload your screenshots to the `screenshots/` folder and push again
2. **Update README**: Replace `yourusername` with your actual GitHub username
3. **Add topics**: On GitHub, click "Add topics" and add: `mern`, `react`, `nodejs`, `mongodb`, `e-commerce`, `bookstore`
4. **Pin repository**: Pin it to your GitHub profile so it's visible

## Future Updates

When you make changes to your code:

```bash
git add .
git commit -m "Description of changes"
git push
```

That's it! Your project is now on GitHub! 🎉
