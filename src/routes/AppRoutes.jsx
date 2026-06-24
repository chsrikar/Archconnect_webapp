// FILE: src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layouts
import MainLayout from '../components/layout/MainLayout';

// Active VEX Pages
import Landing from '../pages/Landing';
import About from '../pages/About';
import ComingSoon from '../pages/ComingSoon';

const AppRoutes = () => {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Active Pages */}
          <Route index element={<Landing />} />
          <Route path="about" element={<About />} />
          <Route path="story" element={<Navigate to="/about" replace />} />

          {/* Under Development / Coming Soon Pages */}
          <Route path="investing" element={<ComingSoon />} />
          <Route path="building" element={<ComingSoon />} />
          <Route path="advisory" element={<ComingSoon />} />
          <Route path="chat" element={<ComingSoon />} />
          <Route path="explore" element={<ComingSoon />} />

          {/* Fallbacks for older routes mapped to Coming Soon */}
          <Route path="login" element={<ComingSoon />} />
          <Route path="signup" element={<ComingSoon />} />
          <Route path="discover" element={<ComingSoon />} />
          <Route path="profile/:id" element={<ComingSoon />} />
          <Route path="portfolio" element={<ComingSoon />} />
          <Route path="pricing" element={<ComingSoon />} />
          <Route path="blog" element={<ComingSoon />} />
          <Route path="blog/:slug" element={<ComingSoon />} />
          <Route path="contact" element={<ComingSoon />} />
          <Route path="dashboard" element={<ComingSoon />} />
          <Route path="dashboard/client" element={<ComingSoon />} />
          <Route path="dashboard/pro" element={<ComingSoon />} />
          <Route path="projects/post" element={<ComingSoon />} />
          <Route path="projects/marketplace" element={<ComingSoon />} />
          <Route path="messages" element={<ComingSoon />} />
          <Route path="booking/:id" element={<ComingSoon />} />
          <Route path="notifications" element={<ComingSoon />} />
          <Route path="saved" element={<ComingSoon />} />
          <Route path="admin" element={<ComingSoon />} />

          {/* Wildcards */}
          <Route path="404" element={<ComingSoon />} />
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
