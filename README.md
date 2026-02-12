# ArchConnect - Design Dreams. Build Realities.

A modern, architecturally-themed React web application that connects Users (Clients), Architects, and Dealers in a seamless construction ecosystem.

## 🎨 Features

- **Role-Based Dashboards**: Separate experiences for Users, Architects, and Dealers
- **Find & Connect**: Users find architects, architects find clients, dealers manage supply requests
- **Project Management**: Track projects from concept to completion
- **Real-Time Chat**: Discussion interface for project collaboration
- **Payment Flow**: Integrated consultation fees and payment tracking
- **ArcAI Assistant**: Role-specific AI chat support
- **Blueprint-Inspired UI**: Modern architectural theme with UNO CSS styling

## 🚀 Tech Stack

- **React 18** - UI Framework
- **React Router DOM** - Navigation
- **UNO CSS** - Utility-first styling
- **Vite** - Build tool
- **LocalStorage** - User session management

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd d:\arch2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Role-based navigation
│   ├── ChatComponent.jsx       # ArcAI chat assistant
│   └── PaymentCard.jsx         # Payment summary card
├── pages/
│   ├── LandingPage.jsx         # Homepage with hero section
│   ├── Register.jsx            # User registration
│   ├── Login.jsx               # User authentication
│   ├── UserDashboard.jsx       # Client dashboard
│   ├── ArchitectDashboard.jsx  # Architect dashboard
│   ├── DealerDashboard.jsx     # Dealer dashboard
│   ├── ProjectDiscussion.jsx   # Project chat & files
│   └── PaymentPage.jsx         # Payment processing
├── App.jsx                     # Main app with routing
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

## 🎭 User Roles

### 👤 Client (User)
- Find and connect with architects
- Create and manage projects
- Track project progress
- Make consultation payments
- Chat with ArcAI for design advice

### 📐 Architect
- Browse available client projects
- Accept and manage projects
- Update project progress
- Collaborate with clients
- Order materials from dealers

### 🚚 Dealer
- Manage material inventory
- Handle supply requests
- Track orders and deliveries
- Manage pricing and stock levels
- Get business insights from ArcAI

## 🎨 Design System

### Colors
- **Primary**: `#4A5568` (Slate Gray)
- **Secondary**: `#A0AEC0` (Light Gray)
- **Accent**: `#5A7C9E` (Steel Blue)
- **Beige**: `#F5F1E8`
- **Blueprint**: `#E8F1F5`

### Typography
- **Primary**: Poppins, Inter
- **Architectural**: Cinzel (serif)

### Components
- Glassmorphic cards
- Neumorphic effects
- Blueprint grid backgrounds
- Smooth transitions and animations

## 🔑 Key Features

### Landing Page
- Hero section with tagline
- Role descriptions
- How it works section
- Stats showcase
- Footer with links

### Authentication
- Role-based registration
- Secure login
- LocalStorage session management

### Dashboards
- **User**: Find architects, manage projects, ArcAI chat
- **Architect**: Find clients, manage ongoing projects, track earnings
- **Dealer**: Supply requests, inventory management, stock alerts

### Project Discussion
- Real-time chat interface
- File upload and sharing
- Payment tracking
- Progress monitoring

### Payment System
- Multiple payment methods (Card, UPI, Net Banking)
- Secure transaction flow
- Payment success animation
- Transaction receipts

### ArcAI Chat
- Context-aware responses based on user role
- Design suggestions for clients
- Layout ideas for architects
- Inventory insights for dealers

## 🛠️ Development

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 📱 Responsive Design

- Mobile-first approach
- Hamburger menu for mobile
- Responsive grid layouts
- Touch-friendly interactions

## 🔒 Security Features

- Encrypted payment information
- SSL encryption indicators
- Secure session management
- Form validation

## 🚀 Future Enhancements

- [ ] Real backend integration
- [ ] WebSocket for real-time chat
- [ ] Advanced project analytics
- [ ] Email notifications
- [ ] Document e-signatures
- [ ] 3D model viewer
- [ ] Virtual site tours
- [ ] Multi-language support

## 📄 License

This project is created for demonstration purposes.

## 👥 Credits

Built with ❤️ for the construction and architecture community.

---

**ArchConnect** - Connecting the construction ecosystem, one project at a time.
