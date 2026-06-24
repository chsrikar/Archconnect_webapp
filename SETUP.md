# ArchConnect - Setup Guide

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# Navigate to http://localhost:5173
```

## Project Overview

ArchConnect is a fully functional React application demonstrating:
- Modern React architecture with functional components and hooks
- UnoCSS for styling (atomic CSS)
- Framer Motion for animations
- Zustand for state management
- React Router v6 for routing
- Mock data for all features

## What's Implemented

### ✅ Complete Features

1. **Authentication System**
   - Login/Signup with role selection
   - Protected routes
   - Role-based access control
   - Zustand persistent auth state

2. **Landing Page**
   - Hero section with animations
   - AI match widget (functional)
   - Stats counter
   - Features showcase
   - CTA sections

3. **Professional Discovery**
   - Search and filter (functional)
   - Professional cards with all details
   - Pagination
   - URL-synced filters

4. **Professional Profiles**
   - Complete profile display
   - Reviews section
   - Booking CTA
   - All professional details

5. **Dashboards**
   - Client dashboard with stats
   - Professional dashboard
   - Quick actions

6. **Other Pages**
   - Portfolio showcase
   - Blog with posts
   - Pricing page
   - About page
   - Contact page with form
   - Admin panel
   - 404 page

7. **Components**
   - Navbar with auth state
   - Footer with links
   - Button, Badge, Avatar, Tag
   - Loader and Skeleton loaders
   - Page transitions

8. **Data Layer**
   - 50 mock architects
   - 50 mock designers
   - 20 mock firms
   - 100 projects
   - 500 reviews
   - 100 conversations
   - 20 blog posts

9. **Services**
   - AI matching algorithm (functional)
   - API service with fetch wrapper
   - All utility functions

10. **Hooks**
    - useAuth
    - useSearch (with debounce)
    - usePagination
    - useIntersection
    - useDebounce

## Architecture

```
src/
├── components/       # Reusable UI components
│   ├── common/       # Buttons, badges, etc.
│   ├── layout/       # Navbar, Footer
│   └── animations/   # Animation components
├── pages/            # Route pages
├── routes/           # Routing config
├── data/             # Mock data
├── hooks/            # Custom hooks
├── services/         # Business logic
├── store/            # Zustand stores
├── utils/            # Helpers, formatters, validators
└── styles/           # Global styles
```

## Design System

All design tokens are defined in `uno.config.js`:
- Colors: Primary (#2F80ED), Secondary (#56CCF2), etc.
- Typography: Syne (display), Inter (body)
- Spacing: 4px base grid
- Shadows, border radius, etc.

## Key Features

### AI Matching Engine
Located in `src/services/aiMatch.js`, this implements a scoring algorithm:
- City match: +30 points
- Budget overlap: +25 points
- Style match: +20 points
- Rating, experience, availability: additional points

### Search System
The `useSearch` hook provides:
- Debounced search (300ms)
- Multi-field search
- URL-synced filters
- Autocomplete suggestions

### State Management
Using Zustand:
- `authStore.js`: Authentication state (persisted)
- `notifStore.js`: Notifications

## Testing the App

### Mock Users
You can log in with any email. The system will create a mock user.
Try different roles:
- client
- architect
- designer
- firm
- admin

### Key Flows to Test

1. **Discovery Flow**
   - Go to /discover
   - Search and filter professionals
   - View professional profile
   - Click "Book Consultation"

2. **Landing AI Match**
   - Fill in criteria on landing page
   - Click "Find My Match"
   - See AI-matched results

3. **Authentication**
   - Sign up with different roles
   - Check role-based redirects
   - Try accessing protected routes

4. **Blog**
   - Browse blog posts
   - Filter by category
   - Read full post

## Development Tips

### Adding New Pages
1. Create page component in `src/pages/`
2. Add route in `src/routes/AppRoutes.jsx`
3. Add navigation link if needed

### Adding New Mock Data
1. Create data file in `src/data/`
2. Export from `src/data/index.js`
3. Use in components

### Styling
Use UnoCSS classes:
- `btn-primary` for primary buttons
- `card-base` for basic cards
- `card-hover` for hoverable cards
- `input-base` for form inputs
- Custom colors: `text-primary`, `bg-primary`, etc.

## Performance Optimizations

- Lazy loading with code splitting (can be added)
- Image optimization with proper sizing
- Debounced search
- Pagination for large lists
- Intersection Observer for animations

## Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy dist/ folder to your hosting
```

Recommended hosts:
- Vercel (zero config)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus states
- `prefers-reduced-motion` support

## Next Steps

To complete the full implementation:

1. **Messaging System**: 3-panel chat interface
2. **Booking Flow**: Calendar + time slots
3. **Project Posting**: Multi-step form
4. **Payment Integration**: Razorpay/Stripe
5. **Portfolio Grid**: Masonry layout with lightbox
6. **Admin Panel**: Full CRUD operations
7. **Notifications**: Real-time updates
8. **Reviews System**: Rating + photos
9. **File Upload**: Drag & drop component
10. **Backend API**: Connect to real API

## Support

For questions or issues:
- Check README.md
- Review component examples
- Check mock data structure

## License

© 2025 ArchConnect. All rights reserved.
