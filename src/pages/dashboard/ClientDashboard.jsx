// FILE: src/pages/dashboard/ClientDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiSearch, FiBookmark, FiCalendar, FiMessageSquare, FiBriefcase } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';

const ClientDashboard = () => {
  const { user } = useAuthStore();
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  const stats = [
    { label: 'Active Projects', value: '3', icon: FiBriefcase, color: 'primary' },
    { label: 'Unread Messages', value: '7', icon: FiMessageSquare, color: 'secondary' },
    { label: 'Saved Pros', value: '12', icon: FiBookmark, color: 'accent' },
    { label: 'Next Appointment', value: 'Tomorrow', icon: FiCalendar, color: 'warning' },
  ];

  const quickActions = [
    { label: 'Post New Project', icon: FiPlus, to: '/projects/post', color: 'primary' },
    { label: 'Find Designers', icon: FiSearch, to: '/discover', color: 'secondary' },
    { label: 'My Bookings', icon: FiCalendar, to: '/bookings', color: 'accent' },
    { label: 'Messages', icon: FiMessageSquare, to: '/messages', color: 'warning' },
  ];

  return (
    <div className="min-h-screen bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-text-base mb-2">
            {greeting}, {user?.name}! 👋
          </h1>
          <p className="text-text-muted">Welcome to your dashboard</p>
        </div>

        {/* Stats */}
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

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-text-base mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="card-hover p-6 text-center"
              >
                <div className={`inline-flex p-4 rounded-lg bg-${action.color}/10 text-${action.color} mb-3`}>
                  <action.icon size={28} />
                </div>
                <p className="font-semibold text-text-base">{action.label}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-base">
            <h2 className="text-xl font-semibold text-text-base mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <div>
                  <p className="text-text-base font-medium">New message from Arjun Sharma</p>
                  <p className="text-sm text-text-muted">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full" />
                <div>
                  <p className="text-text-base font-medium">Project milestone completed</p>
                  <p className="text-sm text-text-muted">Yesterday</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                <div className="w-2 h-2 bg-warning rounded-full" />
                <div>
                  <p className="text-text-base font-medium">Upcoming consultation tomorrow</p>
                  <p className="text-sm text-text-muted">2 days ago</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card-base">
            <h2 className="text-xl font-semibold text-text-base mb-4">Saved Professionals</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full" />
                  <div className="flex-1">
                    <p className="font-medium text-text-base">Professional {i}</p>
                    <p className="text-sm text-text-muted">Architect • Mumbai</p>
                  </div>
                  <Link to="/messages" className="text-primary hover:text-primary-dark">
                    <FiMessageSquare />
                  </Link>
                </div>
              ))}
            </div>
            <Link to="/saved" className="text-primary hover:text-primary-dark text-sm font-medium mt-4 inline-block">
              View all saved →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
