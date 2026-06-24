// FILE: src/routes/RoleRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const RoleRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const hasAccess = Array.isArray(allowedRoles) 
    ? allowedRoles.includes(user?.role)
    : user?.role === allowedRoles;

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <h1 className="text-6xl font-display font-bold text-error mb-4">403</h1>
          <p className="text-xl text-text-muted mb-6">Access Denied</p>
          <p className="text-text-muted mb-8">
            You don't have permission to access this page.
          </p>
          <button
            onClick={() => window.history.back()}
            className="btn-primary"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default RoleRoute;
