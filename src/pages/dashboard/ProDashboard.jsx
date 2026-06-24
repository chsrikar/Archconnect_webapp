// FILE: src/pages/dashboard/ProDashboard.jsx
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEye, FiFileText, FiCalendar, FiDollarSign, FiEdit, FiSearch, FiStar, FiArrowRight, FiMessageSquare } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import StatsWidget from '../../components/dashboard/StatsWidget';
import ChartWidget from '../../components/dashboard/ChartWidget';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import { projects, conversations } from '../../data';
import { findTopMatches } from '../../services/aiMatch';
import { formatCurrency, formatTimeAgo } from '../../utils/formatters';
import PageTransition from '../../components/animations/PageTransition';

const ProDashboard = () => {
  const { user } = useAuthStore();

  // Mock stats
  const stats = [
    { icon: FiEye, label: 'Profile Views', value: '2,847', trend: 12, color: 'primary' },
    { icon: FiFileText, label: 'Active Applications', value: '18', trend: 5, color: 'secondary' },
    { icon: FiCalendar, label: 'Booked Consultations', value: '7', trend: 3, color: 'accent' },
    { icon: FiDollarSign, label: 'Total Earnings', value: '₹4.2L', trend: 18, color: 'success' },
  ];

  // Mock inquiry data for charts
  const inquiryData = [
    { name: 'Mon', inquiries: 12, views: 45 },
    { name: 'Tue', inquiries: 19, views: 62 },
    { name: 'Wed', inquiries: 8, views: 38 },
    { name: 'Thu', inquiries: 15, views: 55 },
    { name: 'Fri', inquiries: 22, views: 78 },
    { name: 'Sat', inquiries: 28, views: 92 },
    { name: 'Sun', inquiries: 16, views: 50 },
  ];

  const earningsData = [
    { name: 'Jan', earnings: 150000 },
    { name: 'Feb', earnings: 220000 },
    { name: 'Mar', earnings: 180000 },
    { name: 'Apr', earnings: 310000 },
    { name: 'May', earnings: 280000 },
    { name: 'Jun', earnings: 420000 },
  ];

  // AI-recommended projects
  const recommendedProjects = useMemo(() => {
    return projects
      .filter(p => p.status === 'active')
      .slice(0, 5);
  }, []);

  // Recent activity
  const recentActivity = [
    { id: 1, type: 'project', text: 'New project match: "3BHK Modern Apartment Interior"', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 2, type: 'message', text: 'Rajesh Kapoor sent you a message', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 3, type: 'booking', text: 'Consultation confirmed for Tomorrow at 3 PM', timestamp: new Date(Date.now() - 14400000).toISOString() },
    { id: 4, type: 'review', text: 'You received a 5-star review from Sunita Verma', timestamp: new Date(Date.now() - 28800000).toISOString() },
    { id: 5, type: 'success', text: 'Profile verification completed', timestamp: new Date(Date.now() - 43200000).toISOString() },
  ];

  // Recent conversations preview
  const recentChats = conversations.slice(0, 3);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Greeting */}
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-text-base">
              {getGreeting()}, {user?.name?.split(' ')[0] || 'Professional'} 👋
            </h1>
            <p className="text-text-muted mt-1">Here's what's happening with your profile today</p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <StatsWidget key={i} {...stat} index={i} />
            ))}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3 mb-8">
            <Link to="/portfolio" className="btn-primary inline-flex items-center gap-2">
              <FiEdit size={16} /> Update Portfolio
            </Link>
            <Link to="/projects/marketplace" className="btn-outline inline-flex items-center gap-2">
              <FiSearch size={16} /> Browse Projects
            </Link>
            <Link to="/messages" className="btn-outline inline-flex items-center gap-2">
              <FiMessageSquare size={16} /> Messages
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts */}
            <div className="lg:col-span-2 space-y-6">
              <ChartWidget
                title="Profile Views & Inquiries (This Week)"
                data={inquiryData}
                type="line"
                dataKeys={['views', 'inquiries']}
                colors={['#2F80ED', '#6FCF97']}
              />
              <ChartWidget
                title="Monthly Earnings"
                data={earningsData}
                type="bar"
                dataKeys={['earnings']}
                height={240}
              />

              {/* New Project Matches */}
              <div className="card-base">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-base">🤖 Recommended Projects</h3>
                  <Link to="/projects/marketplace" className="text-sm text-primary font-medium hover:underline">View All</Link>
                </div>
                <div className="space-y-3">
                  {recommendedProjects.map((project) => (
                    <div key={project.id} className="flex items-center gap-4 p-3 bg-surface rounded-lg hover:shadow-card transition-all">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-text-base text-sm truncate">{project.title}</h4>
                        <p className="text-xs text-text-muted">{project.city} • {project.area?.toLocaleString('en-IN')} sqft • {project.timeline}</p>
                      </div>
                      <span className="text-sm font-semibold text-primary whitespace-nowrap">
                        {formatCurrency(project.budget)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Activity & Messages */}
            <div className="space-y-6">
              <ActivityFeed activities={recentActivity} />

              {/* Recent Messages */}
              <div className="card-base">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-base">Recent Messages</h3>
                  <Link to="/messages" className="text-sm text-primary font-medium hover:underline">View All</Link>
                </div>
                <div className="space-y-3">
                  {recentChats.map((chat) => (
                    <Link key={chat.id} to="/messages" className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface transition-colors">
                      <img src={chat.participantAvatar} alt={chat.participantName} className="w-10 h-10 rounded-full" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-text-base truncate">{chat.participantName}</h4>
                          <span className="text-xs text-text-light">{formatTimeAgo(chat.lastMessageTime)}</span>
                        </div>
                        <p className="text-xs text-text-muted truncate">{chat.lastMessage}</p>
                      </div>
                      {chat.unreadCount > 0 && (
                        <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{chat.unreadCount}</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProDashboard;
