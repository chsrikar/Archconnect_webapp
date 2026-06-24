# ArchConnect - Quick Start Guide

## 🚀 Get Running in 2 Minutes

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start development server
npm run dev

# 3. Open your browser
# http://localhost:5173
```

That's it! The app is now running. 🎉

---

## 🎯 What to Try First

### 1. Explore the Landing Page
Visit: `http://localhost:5173/`

**Try the AI Match Widget:**
- Fill in budget (e.g., 5000000)
- Select a city (e.g., Mumbai)
- Choose property type (e.g., Residential)
- Select style (e.g., Modern)
- Click "Find My Match"
- See AI-scored results!

### 2. Browse Professionals
Visit: `http://localhost:5173/discover`

**Features:**
- Search by name, city, or specialization
- Filter by city and type
- Click any card to view full profile
- Pagination at the bottom

### 3. Try Authentication
Click "Sign Up" in navbar

**Flow:**
1. Choose your role (try "Client" first)
2. Fill in the form
3. Accept terms
4. Submit
5. You'll be redirected to your dashboard!

### 4. View Professional Profile
Visit any professional from Discovery page

**Features:**
- Full profile with banner
- Reviews from clients
- Booking CTA
- All details displayed

### 5. Check Out the Blog
Visit: `http://localhost:5173/blog`

**Features:**
- Filter by category
- Featured post at top
- Read full articles
- Author info

---

## 📱 Test on Different Devices

### Desktop
- Default view is optimized for desktop
- All features fully accessible

### Mobile/Tablet
- Use browser DevTools
- Press F12 → Toggle device toolbar
- Try different screen sizes
- Mobile menu appears < 768px

---

## 🎨 Explore the Design System

All design tokens are in `uno.config.js`:

### Colors
```jsx
className="text-primary"      // #2F80ED blue
className="bg-secondary"       // #56CCF2 light blue
className="text-accent"        // #6FCF97 green
className="bg-surface"         // #F8FAFC light gray
```

### Components
```jsx
className="btn-primary"        // Primary button
className="btn-outline"        // Outlined button
className="card-base"          // Basic card
className="card-hover"         // Hoverable card
className="input-base"         // Form input
className="badge-primary"      // Badge/tag
```

### Spacing
```jsx
className="p-4"   // 16px padding
className="m-6"   // 24px margin
className="gap-8" // 32px gap
```

---

## 🔍 Explore the Code

### Key Files to Check

**Entry Point:**
```
src/main.jsx → src/App.jsx → src/routes/AppRoutes.jsx
```

**Most Polished Pages:**
- `src/pages/Landing.jsx` - Full featured landing
- `src/pages/discovery/Discover.jsx` - Search & filter
- `src/pages/discovery/ProfessionalProfile.jsx` - Profile page

**Mock Data:**
```
src/data/architects.js   - 50 architects
src/data/designers.js    - 50 designers
src/data/firms.js        - 20 design firms
src/data/projects.js     - 100 projects
src/data/reviews.js      - 500 reviews
```

**AI Matching:**
```
src/services/aiMatch.js  - The magic! 🪄
```

**Useful Utilities:**
```
src/utils/formatters.js  - Currency, dates, numbers
src/utils/validators.js  - Form validation
src/utils/helpers.js     - General helpers
```

---

## 🧪 Mock Login

Login with **any email address**. The system will create a mock user.

**Try different roles:**
- `client` → Redirects to `/dashboard/client`
- `architect` → Redirects to `/dashboard/pro`
- `designer` → Redirects to `/dashboard/pro`
- `firm` → Redirects to `/dashboard/pro`
- `admin` → Redirects to `/admin`

**Example:**
- Email: test@example.com
- Password: anything
- Role: Toggle between Client/Professional

---

## 🎬 Demo Scenarios

### Scenario 1: Client Journey
1. Visit landing page
2. Use AI match widget
3. Go to Discover
4. Search for "Mumbai"
5. View a profile
6. Click "Book Consultation" (redirects to login)
7. Sign up as Client
8. See dashboard

### Scenario 2: Professional Journey
1. Visit landing page
2. Click "Join as Professional"
3. Sign up as Architect
4. Choose role
5. Fill profile info
6. See pro dashboard
7. Browse project marketplace

### Scenario 3: Content Exploration
1. Read blog posts
2. Filter by category
3. Check pricing page
4. View about page
5. Try contact form

---

## 📊 Data Overview

**What's Available:**

| Data Type | Count | Realistic? |
|-----------|-------|-----------|
| Architects | 50 | ✅ Indian names, cities |
| Designers | 50 | ✅ Indian names, cities |
| Firms | 20 | ✅ Company names |
| Projects | 100 | ✅ Real project types |
| Reviews | 500 | ✅ Varied ratings |
| Messages | 100 | ✅ Conversation threads |
| Blog Posts | 20 | ✅ Design topics |

All data uses:
- ✅ Indian cities (Mumbai, Delhi, Bangalore, etc.)
- ✅ Indian currency (₹) formatted correctly
- ✅ Realistic ratings (3.5 - 5.0)
- ✅ Proper experience levels
- ✅ Real specializations

---

## 🛠️ Common Tasks

### Add a New Page

1. Create page component:
```jsx
// src/pages/MyNewPage.jsx
import React from 'react';

const MyNewPage = () => {
  return (
    <div className="min-h-screen bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold text-text-base">
          My New Page
        </h1>
      </div>
    </div>
  );
};

export default MyNewPage;
```

2. Add route:
```jsx
// src/routes/AppRoutes.jsx
import MyNewPage from '../pages/MyNewPage';

// Add inside <Routes>:
<Route path="my-page" element={<MyNewPage />} />
```

3. Add nav link (if needed):
```jsx
// src/components/layout/Navbar.jsx
// Add to navLinks array:
{ to: '/my-page', label: 'My Page' }
```

### Use Mock Data

```jsx
import { professionals, projects, reviews } from '../data';

// In component:
const MyComponent = () => {
  const topArchitects = professionals
    .filter(p => p.type === 'architect')
    .slice(0, 10);

  return (
    <div>
      {topArchitects.map(arch => (
        <div key={arch.id}>{arch.name}</div>
      ))}
    </div>
  );
};
```

### Create a New Component

```jsx
// src/components/common/MyComponent.jsx
import React from 'react';
import { motion } from 'framer-motion';

const MyComponent = ({ title, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-base"
    >
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      {children}
    </motion.div>
  );
};

export default MyComponent;
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
# On Mac/Linux:
lsof -ti:5173 | xargs kill -9

# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use different port:
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Hot Reload Not Working
```bash
# Restart dev server
# Press Ctrl+C then
npm run dev
```

### Styles Not Applying
Check:
1. Class names match UnoCSS config
2. No typos in class names
3. Browser console for errors
4. Try hard refresh (Ctrl+Shift+R)

---

## 📚 Learn More

**Key Technologies:**
- [React](https://react.dev) - UI library
- [Vite](https://vitejs.dev) - Build tool
- [UnoCSS](https://unocss.dev) - CSS engine
- [Framer Motion](https://www.framer.com/motion) - Animations
- [React Router](https://reactrouter.com) - Routing
- [Zustand](https://github.com/pmndrs/zustand) - State

**Project Docs:**
- `README.md` - Project overview
- `SETUP.md` - Detailed setup
- `PROJECT_STATUS.md` - What's done
- `COMPONENTS_TODO.md` - What to build
- `BUILD_CHECKLIST.md` - Deployment guide

---

## 💡 Pro Tips

1. **Use the AI Match Engine** - It actually works! Try different criteria.

2. **Check the Console** - Useful logs show what's happening.

3. **Browse Mock Data** - Look at `src/data/*.js` to understand structures.

4. **Use UnoCSS Classes** - Check `uno.config.js` for available shortcuts.

5. **Explore Components** - See how Button, Badge, etc. are built.

6. **Read Utils** - Lots of useful functions in `src/utils/`.

7. **Test Search** - The search in Discovery is fully functional!

8. **Try Different Roles** - Each role sees different content.

---

## ✨ Next Steps

Once you're comfortable:

1. **Read `COMPONENTS_TODO.md`** - See what to build next
2. **Check `PROJECT_STATUS.md`** - Understand current state
3. **Review `BUILD_CHECKLIST.md`** - Plan for production
4. **Start Building!** - Pick a component and implement it

---

## 🎉 You're Ready!

The app is running, you know how to navigate it, and you understand the structure.

**Happy coding!** 🚀

---

**Quick Links:**
- Landing: http://localhost:5173/
- Discover: http://localhost:5173/discover
- Blog: http://localhost:5173/blog
- Pricing: http://localhost:5173/pricing
- Login: http://localhost:5173/login
