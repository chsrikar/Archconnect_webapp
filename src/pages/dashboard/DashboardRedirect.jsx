// FILE: src/pages/dashboard/DashboardRedirect.jsx
import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

const DashboardRedirect = () => {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect based on role
  if (user.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  if (['architect', 'designer', 'firm'].includes(user.role)) {
    return <Navigate to="/dashboard/pro" replace />;
  }

  return <Navigate to="/dashboard/client" replace />;
};

export default DashboardRedirect;
