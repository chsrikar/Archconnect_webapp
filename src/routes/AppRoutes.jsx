// FILE: src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Layouts
import MainLayout from '../components/layout/MainLayout';

// Public Pages
import Landing from '../pages/Landing';
import Login from '../pages/auth/Login';
import Signup from '../pages/auth/Signup';
import Discover from '../pages/discovery/Discover';
import ProfessionalProfile from '../pages/discovery/ProfessionalProfile';
import Portfolio from '../pages/portfolio/Portfolio';
import Pricing from '../pages/pricing/Pricing';
import Blog from '../pages/blog/Blog';
import BlogPost from '../pages/blog/BlogPost';
import About from '../pages/About';
import Contact from '../pages/Contact';

// Protected Pages
import ClientDashboard from '../pages/dashboard/ClientDashboard';
import ProDashboard from '../pages/dashboard/ProDashboard';
import PostProject from '../pages/projects/PostProject';
import Marketplace from '../pages/projects/Marketplace';
import Messages from '../pages/messaging/Messages';
import Booking from '../pages/booking/Booking';
import Notifications from '../pages/notifications/Notifications';
import SavedProfessionals from '../pages/saved/SavedProfessionals';

// Admin
import AdminPanel from '../pages/admin/AdminPanel';

// 404
import NotFound from '../pages/NotFound';

// Dashboard redirect based on role
import DashboardRedirect from '../pages/dashboard/DashboardRedirect';

const AppRoutes = () => {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="discover" element={<Discover />} />
          <Route path="profile/:id" element={<ProfessionalProfile />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          {/* Protected Routes */}
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <DashboardRedirect />
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard/client"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles="client">
                  <ClientDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard/pro"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles={['architect', 'designer', 'firm']}>
                  <ProDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="projects/post"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles="client">
                  <PostProject />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="projects/marketplace"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles={['architect', 'designer', 'firm']}>
                  <Marketplace />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />
          <Route
            path="booking/:id"
            element={
              <ProtectedRoute>
                <Booking />
              </ProtectedRoute>
            }
          />
          <Route
            path="notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="saved"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles="client">
                  <SavedProfessionals />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="admin"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles="admin">
                  <AdminPanel />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
