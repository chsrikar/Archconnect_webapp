# ArchConnect - Remaining Components & Features

## Overview
The foundation of ArchConnect is complete with routing, authentication, state management, mock data, and core pages. This document lists components and features that need implementation to match the full specification.

## Priority 1 - Core User Flows

### Cards Components (`src/components/cards/`)

#### ProfessionalCard.jsx
- Display professional in grid/list view
- Props: professional, viewMode
- Features:
  - Avatar with verified badge
  - Name, type, location
  - Rating stars + review count
  - Specializations (max 3 tags)
  - Starting rate
  - Save button (heart icon)
  - View Profile link
  - Hover: scale + shadow

#### ProjectCard.jsx
- Display project in marketplace
- Props: project
- Features:
  - Title + description (truncated)
  - Budget range + city + timeline
  - Property type badge
  - Applicant count
  - "Apply Now" button
  - Posted time ago

#### BlogCard.jsx
- Already functional in Blog.jsx
- Can be extracted to reusable component

#### ReviewCard.jsx
- Display review with rating
- Props: review
- Features:
  - Client name + avatar
  - Star rating (5 stars)
  - Review text
  - Photos gallery
  - Category ratings
  - Professional response (if exists)
  - Helpful count
  - Date

### Form Components (`src/components/forms/`)

#### InputField.jsx
```jsx
// Text input with label, error, icon
<InputField
  label="Email"
  type="email"
  name="email"
  value={value}
  onChange={handleChange}
  error={errors.email}
  icon={FiMail}
  placeholder="you@example.com"
  required
/>
```

#### SelectField.jsx
```jsx
// Dropdown select
<SelectField
  label="City"
  name="city"
  value={value}
  onChange={handleChange}
  options={cities}
  placeholder="Select city"
/>
```

#### FileUpload.jsx
- Drag & drop zone
- File preview
- Progress bar
- Multiple files support
- Accept specific types
- Size validation

#### RangeSlider.jsx
- Dual handle slider
- Min/max values
- Budget/area range selector
- Display formatted values

### Modal Components (`src/components/modals/`)

#### BookingModal.jsx
- Calendar date picker
- Time slot grid
- Mode selector (Video/Phone/In-Person)
- Address field (if in-person)
- Summary card
- Confirm button

#### HireModal.jsx
- Professional summary
- Project details form
- Budget confirmation
- Terms acceptance
- Proceed to payment

#### LoginPromptModal.jsx
- Appears when unauthenticated user tries protected action
- "You need to log in" message
- Login/Signup buttons
- Close button

## Priority 2 - Enhanced Features

### Chat Components (`src/components/chat/`)

#### ChatWindow.jsx
- 3-panel layout
  - Left: Conversation list
  - Center: Messages
  - Right: Conversation info
- Message bubbles
- Date separators
- Typing indicator
- Read receipts

#### MessageBubble.jsx
- Sent/received styling
- Timestamp
- Read status
- Image/file attachments

#### TypingIndicator.jsx
- Animated dots
- "[Name] is typing..."

### Dashboard Components (`src/components/dashboard/`)

#### StatsWidget.jsx
- Icon + label + value
- Color variant
- Optional trend indicator
- Click action

#### ActivityFeed.jsx
- Timeline view
- Activity items with icons
- Timestamps
- Links to related content

#### ChartWidget.jsx
- Recharts integration
- Line/Bar/Area charts
- Responsive
- Tooltips

### Portfolio Components (`src/components/portfolio/`)

#### PortfolioGrid.jsx
- Masonry layout
- Image lazy loading
- Hover overlay with details
- Filter by category
- Click opens lightbox

#### PortfolioItem.jsx
- Project card in grid
- Cover image
- Title + client
- Cost + duration
- Category tags

#### LightboxViewer.jsx
- Full-screen image viewer
- Navigation arrows
- Zoom controls
- Close button
- Keyboard navigation

## Priority 3 - Page Implementations

### Messaging Page (Complete)
- Integrate ChatWindow component
- Search conversations
- Filter unread
- Pin important chats
- Archive conversations

### Booking Page (Complete)
- Calendar component
- Time slot selection
- Mode selector UI
- Form validation
- Confirmation screen
- Payment integration placeholder

### Post Project Page (Complete)
- Multi-step wizard (4 steps)
  1. Basics (title, type, city, area)
  2. Requirements (budget, timeline, description, style)
  3. Media (image upload)
  4. Review & Submit
- Progress indicator
- Form validation
- AI match preview after submit
- Success animation

### Reviews Page (Complete)
- Star rating input
- Text review (min 50 chars)
- Category ratings sliders
- Photo upload
- Submit review
- Edit own reviews

### Saved Professionals Page (Complete)
- Grid of saved professionals
- Remove from saved
- Quick message button
- Sort/filter options
- Empty state

### Notifications Page (Complete)
- Tabs (All, Messages, Bookings, Projects, Offers, System)
- Notification cards with icons
- Mark as read
- Mark all as read
- Clear all
- Real-time updates (mock)

## Priority 4 - Polish & UX

### Empty States
Create components for:
- No search results
- No saved professionals
- No messages yet
- No notifications
- No projects posted
- 0 applicants

### Error States
- Form validation errors
- API error messages
- Network error
- 404 within sections

### Loading States
- SkeletonLoader variants for:
  - Professional cards
  - Project cards
  - Chat messages
  - Dashboard widgets
  - Blog posts

### Animations
All using Framer Motion:
- Page transitions (fade + Y)
- Card entrance (stagger)
- Modal enter/exit
- Button hover states
- Success celebrations
- Counter animations

## Priority 5 - Advanced Features

### How It Works Section (Landing)
- Horizontal stepper (desktop)
- Vertical stepper (mobile)
- Animated connector line
- 5 steps with icons
- Scroll-triggered animation

### Testimonials Carousel (Landing)
- Auto-scroll carousel
- Manual navigation
- Pause on hover
- Mobile swipe
- 6 testimonial cards

### FAQ Accordion (Landing)
- Smooth expand/collapse
- Only one open at a time
- 10 questions
- Animated chevron icon

### Advanced Search/Filters
- More filter options:
  - Budget range slider
  - Experience range
  - Rating minimum
  - Availability
  - Languages
  - Software skills
- Save search preferences
- Sort options:
  - Relevance
  - Rating
  - Experience
  - Price (low/high)
  - Newest

### Professional Verification Flow
- Upload license
- Submit portfolio samples
- Experience verification
- Review process
- Approval notification

## Implementation Guide

### Component Template
```jsx
// FILE: src/components/[category]/[ComponentName].jsx
import React from 'react';
import { motion } from 'framer-motion';

const ComponentName = ({ prop1, prop2 }) => {
  // State
  const [state, setState] = React.useState();

  // Handlers
  const handleAction = () => {
    // logic
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="component-classes"
    >
      {/* Component JSX */}
    </motion.div>
  );
};

export default ComponentName;
```

### Styling Guidelines
- Use UnoCSS classes from config
- Follow spacing scale (4px grid)
- Use design tokens for colors
- Implement hover states
- Add focus states for accessibility
- Support dark mode (future)

### Data Integration
- Import from `src/data/`
- Use provided mock data structures
- Apply formatters from `src/utils/formatters.js`
- Validate with `src/utils/validators.js`

### Animation Guidelines
- Page transitions: 300ms
- Hover: 200ms
- Modal: 250ms
- Respect `prefers-reduced-motion`
- Use spring physics for natural feel

## Testing Checklist

For each component:
- [ ] Renders correctly with all prop combinations
- [ ] Handles loading state
- [ ] Handles error state
- [ ] Handles empty state
- [ ] Responsive on mobile/tablet/desktop
- [ ] Accessible (keyboard nav, ARIA labels)
- [ ] Animations smooth and performant
- [ ] Matches design system colors/spacing
- [ ] Works with mock data

## Estimated Completion Time

- Priority 1: 8-12 hours
- Priority 2: 10-15 hours
- Priority 3: 15-20 hours
- Priority 4: 5-8 hours
- Priority 5: 10-15 hours

**Total: 48-70 hours**

## Notes

- All routes are configured
- Mock data is ready
- Design system is complete
- Utilities are available
- Authentication works
- The foundation is solid

Focus on one component at a time, test thoroughly, and maintain consistency with the existing codebase.
