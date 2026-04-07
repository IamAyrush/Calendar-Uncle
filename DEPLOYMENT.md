# Interactive Calendar - Quick Deployment Guide

## 🚀 Deploy to Vercel (Recommended - 2 minutes)

### Option A: Using the Vercel CLI
```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Navigate to your project directory
cd interactive-calendar

# Deploy
vercel
```

### Option B: Connect GitHub to Vercel
1. Push your project to GitHub: `git push origin master`
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Your app will be live in ~30 seconds!

**Vercel gives you automatic:**
- HTTPS certificates
- Global CDN
- Automatic deployments on `git push`
- Preview URLs for pull requests

## 🌐 Deploy to Netlify (Alternative - 3 minutes)

### Option A: Using Netlify CLI
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=.next
```

### Option B: Drag and Drop
1. `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop your `.next` folder
4. Done!

## 📋 Pre-Deployment Checklist

- [ ] Verify app runs locally: `npm run dev`
- [ ] Test all features work
- [ ] Check mobile responsiveness
- [ ] Build succeeds: `npm run build`
- [ ] No console errors in DevTools
- [ ] localStorage demo works (add note, refresh page)

## 🔗 After Deployment

Your app will be available at a URL like:
- Vercel: `https://your-project-name.vercel.app`
- Netlify: `https://your-project-name.netlify.app`

## 📱 Testing on Mobile

1. Get your deployment URL
2. Open on phone/tablet
3. Test date selection, notes, theme toggle
4. Verify layout adapts properly

## 💡 Pro Tips

- Set up GitHub repository for automatic deployments
- Add a custom domain in platform settings
- Enable analytics to track usage
- Set up environment variables if needed (not required for this project)

## 🐛 Troubleshooting

**App won't build?**
- Check Node.js version: `node --version` (needs 18+)
- Run `npm install` and try again
- Check console for error messages

**Dark mode not working?**
- Clear browser cache
- Check localStorage is enabled
- Try private/incognito window

**Dates not saving?**
- Verify localStorage is enabled
- Check browser DevTools > Application > Local Storage
- Refresh page to verify persistence

---

Choose Vercel for the best experience! 🎉
