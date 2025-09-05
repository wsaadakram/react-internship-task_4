# Netlify Deployment Guide

This guide will help you deploy your TechFlow landing page to Netlify.

## Method 1: Deploy via Netlify Dashboard (Recommended)

### Step 1: Prepare Your Repository
1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Make sure all files are committed and pushed

### Step 2: Connect to Netlify
1. Go to [netlify.com](https://netlify.com) and sign up/login
2. Click "New site from Git"
3. Choose your Git provider (GitHub, GitLab, or Bitbucket)
4. Select your repository

### Step 3: Configure Build Settings
Netlify will automatically detect the settings from `netlify.toml`, but you can verify:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 18

### Step 4: Deploy
1. Click "Deploy site"
2. Wait for the build to complete
3. Your site will be live at a random URL like `https://amazing-name-123456.netlify.app`

## Method 2: Deploy via Netlify CLI

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Login to Netlify
```bash
netlify login
```

### Step 3: Build Your Project
```bash
npm run build
```

### Step 4: Deploy
```bash
# Deploy to a draft URL first
netlify deploy

# Deploy to production
netlify deploy --prod
```

## Method 3: Drag and Drop Deployment

### Step 1: Build Your Project
```bash
npm run build
```

### Step 2: Deploy
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder to the deploy area
3. Your site will be live immediately

## Custom Domain (Optional)

1. In your Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain name
4. Follow the DNS configuration instructions

## Environment Variables (If Needed)

If you need environment variables:
1. Go to "Site settings" > "Environment variables"
2. Add your variables
3. Redeploy your site

## Build Optimization

The `netlify.toml` file includes:
- Automatic redirects for SPA routing
- Security headers
- Cache optimization for static assets
- Node.js version specification

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure Node.js version is compatible
- Check build logs in Netlify dashboard

### Site Not Loading
- Verify the publish directory is set to `dist`
- Check that `index.html` exists in the dist folder
- Review redirect rules in `netlify.toml`

### Performance Issues
- The configuration includes cache headers for optimal performance
- Static assets are cached for 1 year
- CSS and JS files are optimized

## Continuous Deployment

Once connected to Git:
- Every push to your main branch will trigger a new deployment
- Pull requests can be deployed as previews
- You can set up branch-specific deployments

## Support

For more help:
- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Community](https://community.netlify.com/)
