import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Register from './pages/Register'
import Login from './pages/Login'
import UserDashboard from './pages/UserDashboard'
import ArchitectDashboard from './pages/ArchitectDashboard'
import InteriorDashboard from './pages/InteriorDashboard'
import DealerDashboard from './pages/DealerDashboard'
import ProjectDiscussion from './pages/ProjectDiscussion'
import PaymentPage from './pages/PaymentPage'
import Profile from './pages/Profile'
import Projects from './pages/Projects'
import ArcAIChat from './pages/ArcAIChat'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/architect/dashboard" element={<ArchitectDashboard />} />
        <Route path="/interior/dashboard" element={<InteriorDashboard />} />
        <Route path="/dealer/dashboard" element={<DealerDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/arcai" element={<ArcAIChat />} />
        <Route path="/project/:id" element={<ProjectDiscussion />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
