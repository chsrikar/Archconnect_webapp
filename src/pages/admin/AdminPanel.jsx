// FILE: src/pages/admin/AdminPanel.jsx
import React from 'react';
import { FiUsers, FiBriefcase, FiStar, FiDollarSign } from 'react-icons/fi';

const AdminPanel = () => {
  const stats = [
    { label: 'Total Users', value: '12,543', icon: FiUsers, color: 'primary' },
    { label: 'Active Projects', value: '234', icon: FiBriefcase, color: 'secondary' },
    { label: 'Total Reviews', value: '8,921', icon: FiStar, color: 'warning' },
    { label: 'Revenue (₹)', value: '₹45.2L', icon: FiDollarSign, color: 'success' },
  ];

  return (
    <div className="min-h-screen bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-text-base mb-8">
          Admin Panel
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="card-base">
              <div className={`inline-flex p-3 rounded-lg bg-${stat.color}/10 text-${stat.color} mb-4`}>
                <stat.icon size={24} />
              </div>
              <p className="text-3xl font-bold text-text-base mb-1">{stat.value}</p>
              <p className="text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Management Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-base">
            <h2 className="text-xl font-semibold text-text-base mb-4">
              User Management
            </h2>
            <p className="text-text-muted">
              Manage users, verify professionals, and handle account issues.
            </p>
            <button className="btn-primary mt-4">Manage Users</button>
          </div>

          <div className="card-base">
            <h2 className="text-xl font-semibold text-text-base mb-4">
              Project Management
            </h2>
            <p className="text-text-muted">
              Monitor active projects and resolve disputes.
            </p>
            <button className="btn-primary mt-4">View Projects</button>
          </div>

          <div className="card-base">
            <h2 className="text-xl font-semibold text-text-base mb-4">
              Review Moderation
            </h2>
            <p className="text-text-muted">
              Review flagged content and moderate reviews.
            </p>
            <button className="btn-primary mt-4">Moderate Reviews</button>
          </div>

          <div className="card-base">
            <h2 className="text-xl font-semibold text-text-base mb-4">
              Analytics
            </h2>
            <p className="text-text-muted">
              View detailed analytics and generate reports.
            </p>
            <button className="btn-primary mt-4">View Analytics</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
