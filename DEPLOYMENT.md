# ChemMentor NEB - Deployment Guide

## GitHub Repository Setup

### Step 1: Create GitHub Repository
1. Go to [GitHub.com](https://github.com)
2. Click "New repository" or go to https://github.com/new
3. Repository name: `chemmentor-neb`
4. Description: `AI Chemistry tutor for Nepal NEB curriculum with multiple file upload support`
5. Make it Public (recommended) or Private
6. Don't initialize with README (we already have one)
7. Click "Create repository"

### Step 2: Push to GitHub
After creating the repository, run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/chemmentor-neb.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Environment Setup

### Required Environment Variables
Create a `.env.local` file with:
```
API_KEY=your_gemini_api_key_here
```

### Get Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key to your `.env.local` file

## Local Development

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## Deployment Options

### 1. Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### 2. Netlify
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

### 3. GitHub Pages
1. Build the project: `npm run build`
2. Push `dist` folder to `gh-pages` branch
3. Enable GitHub Pages in repository settings

## Features Completed

✅ **UI/UX Enhancements**
- Glassmorphism design with animated gradients
- Responsive layout with mobile hamburger menu
- Fixed header/footer with scrollable chat area
- Optimized message width constraints

✅ **Chemistry Content Formatting**
- Proper chemical formulas with subscripts (H₂O, H₂SO₄)
- Enhanced chemistry terms highlighting
- MathJax integration for equations
- References section with educational links

✅ **Multiple File Upload System**
- Support for up to 10 files simultaneously
- File size limit: 200MB per file
- Supported formats: PNG, JPG, JPEG, WEBP, PDF
- Individual file solving with dedicated buttons
- Bulk "Solve All" functionality
- File preview with thumbnails
- Remove individual files or clear all

✅ **Quick Actions Sidebar**
- 8 predefined chemistry topics for NEB curriculum
- Responsive design with mobile overlay
- Enhanced branding with Nepal Board Expert badge

✅ **Technical Implementation**
- TypeScript for type safety
- Vite for fast development and building
- Tailwind CSS for styling
- Google Gemini AI integration
- Proper error handling and loading states

## Project Structure
```
chemmentor-neb/
├── src/
│   ├── App.tsx              # Main application component
│   ├── index.tsx           # Application entry point
│   ├── types.ts            # TypeScript type definitions
│   ├── constants.ts        # Quick actions and system prompts
│   ├── services/
│   │   └── geminiService.ts # Google Gemini AI integration
│   └── styles/
│       └── index.css       # Global styles and animations
├── public/
│   └── index.html          # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── README.md              # Project documentation
```

## Next Steps
1. Create GitHub repository
2. Push code using the commands above
3. Set up deployment on Vercel/Netlify
4. Add your Gemini API key
5. Test the application thoroughly
6. Share with users!