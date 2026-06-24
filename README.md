# ArchConnect - Connecting Vision with Design

A direct-to-professional marketplace connecting Homeowners, Renters, and Real Estate Developers with Architects, Interior Designers, and Design Firms.

## 📚 **NEW USER? START HERE!**

👉 **Read [START_HERE.md](./START_HERE.md) first** - Complete navigation guide  
👉 **Then [QUICKSTART.md](./QUICKSTART.md)** - Get running in 2 minutes  
👉 **Check [PROJECT_STATUS.md](./PROJECT_STATUS.md)** - What's built, what's not

---

## 🚀 Tech Stack

- **Frontend Framework**: React 18+ (Functional Components + Hooks)
- **Routing**: React Router DOM v6
- **Styling**: UnoCSS (Atomic CSS Engine)
- **Animations**: Framer Motion
- **Icons**: React Icons
- **State Management**: Zustand
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Notifications**: React Hot Toast

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── assets/          # Images and icons
├── components/      # Reusable UI components
│   ├── common/      # Button, Badge, Avatar, Tag, etc.
│   ├── layout/      # Navbar, Footer, Sidebar
│   ├── cards/       # ProfessionalCard, ProjectCard, etc.
│   ├── forms/       # Form components
│   └── ...
├── data/            # Mock data (architects, designers, projects, etc.)
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── routes/          # Routing configuration
├── services/        # API and business logic
├── store/           # Zustand state management
├── styles/          # Global styles
└── utils/           # Utility functions
```

## 🎨 Design System

### Colors
- Primary: #2F80ED
- Secondary: #56CCF2
- Accent: #6FCF97
- Surface: #F8FAFC
- Text Base: #1F2937

### Typography
- Display: Syne (Headlines)
- Body: Inter (UI Text)
- Mono: JetBrains Mono (Code)

### Spacing
- Base Grid: 4px
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px

## 🔑 Key Features

- **AI Matching Engine**: Smart professional matching based on project requirements
- **Real-time Messaging**: Secure client-professional communication
- **Portfolio Showcase**: Beautiful masonry grid layouts
- **Booking System**: Integrated consultation scheduling
- **Role-based Access**: Client, Professional, Firm, and Admin roles
- **Responsive Design**: Mobile-first approach
- **Advanced Search**: Debounced search with URL-synced filters

## 📱 Pages

### Public Pages
- Landing Page with AI Match Widget
- Professional Discovery (Search & Filter)
- Professional Profiles
- Portfolio Showcase
- Pricing
- Blog
- About & Contact

### Protected Pages
- Client Dashboard
- Professional Dashboard
- Project Posting
- Project Marketplace
- Messaging System
- Booking/Consultation
- Notifications Center
- Saved Professionals

### Admin
- Admin Panel with Analytics
- User Management
- Project Management
- Review Moderation

## 🔐 Authentication

The app uses Zustand for auth state management with localStorage persistence. Mock authentication is implemented for demo purposes.

### Roles
- `client` - Homeowners, Renters, Developers
- `architect` - Architects
- `designer` - Interior Designers
- `firm` - Design Firms
- `admin` - System Administrators

## 📊 Mock Data

Comprehensive mock data includes:
- 50 Architects
- 50 Interior Designers
- 20 Design Firms
- 100 Projects
- 500 Reviews
- 100 Message Conversations
- 20 Blog Posts

All with realistic Indian names, cities, and currency (₹).

## 🎯 AI Matching Algorithm

Scoring factors (total: ~130 points):
- City match: +30
- Budget overlap: +25
- Style match: +20
- Specialization match: +15
- Rating weight: +15 (normalized)
- Availability: +10
- Verification: +8
- Experience: +7
- Project count: +5
- Response time: +5

## 🛠️ Development Notes

### Component Guidelines
- Use functional components only
- Implement proper prop validation
- Follow atomic design principles
- Ensure accessibility (WCAG AA)
- Respect `prefers-reduced-motion`

### Animation Guidelines
- Page transitions: fade + Y slide
- Cards: fade + scaleY on viewport enter
- Hover states: translateY(-4px) + shadow
- Use Framer Motion throughout

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640-1024px
- Desktop: > 1024px
- Wide: > 1440px (max-width: 1280px)

## 🚧 TODO: Complete Implementation

The foundation is built. To complete the app, create these remaining files:

### Components to Create

#### Common Components
- `Badge.jsx` - Status badges and tags
- `Avatar.jsx` - User avatars with fallback
- `Tag.jsx` - Chips/pills for categories
- `Divider.jsx` - Section dividers
- `Loader.jsx` - Loading spinners
- `SkeletonLoader.jsx` - Skeleton screens

#### Card Components
- `ProfessionalCard.jsx` - Professional listings
- `ProjectCard.jsx` - Project tiles
- `BlogCard.jsx` - Blog post cards
- `ReviewCard.jsx` - Review display

#### Form Components
- `InputField.jsx` - Text inputs
- `SelectField.jsx` - Dropdown selects
- `FileUpload.jsx` - File upload with preview
- `RangeSlider.jsx` - Budget/area sliders

#### Modal Components
- `BookingModal.jsx` - Consultation booking
- `HireModal.jsx` - Hire confirmation
- `LoginPromptModal.jsx` - Auth prompts

### Pages to Create

- All dashboard pages
- Post Project flow
- Messaging interface
- Booking system
- Profile pages
- Admin panel

See the original prompt for detailed specs on each page.

## 📝 License

© 2025 ArchConnect. All rights reserved.
