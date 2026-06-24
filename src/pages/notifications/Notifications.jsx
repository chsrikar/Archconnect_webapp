// FILE: src/pages/notifications/Notifications.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMessageSquare, FiCalendar, FiBriefcase, FiTag, FiSettings, FiBell, FiCheckCircle, FiTrash2 } from 'react-icons/fi';
import useNotifStore from '../../store/notifStore';
import { formatTimeAgo } from '../../utils/formatters';
import PageTransition from '../../components/animations/PageTransition';

const TABS = [
  { id: 'all', label: 'All', icon: FiBell },
  { id: 'message', label: 'Messages', icon: FiMessageSquare },
  { id: 'booking', label: 'Bookings', icon: FiCalendar },
  { id: 'project', label: 'Projects', icon: FiBriefcase },
  { id: 'offer', label: 'Offers', icon: FiTag },
  { id: 'system', label: 'System', icon: FiSettings },
];

// Generate initial mock notifications
const mockNotifications = [
  { id: 1, type: 'message', text: 'Arjun Sharma sent you a new message about "3BHK Interior"', timestamp: new Date(Date.now() - 1800000).toISOString(), read: false },
  { id: 2, type: 'booking', text: 'Your consultation with Priya Patel is confirmed for tomorrow at 3 PM', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false },
  { id: 3, type: 'project', text: 'New project match: "Villa Renovation in Goa" (92% match)', timestamp: new Date(Date.now() - 7200000).toISOString(), read: false },
  { id: 4, type: 'offer', text: 'Limited time: Upgrade to Professional plan with 30% off', timestamp: new Date(Date.now() - 14400000).toISOString(), read: true },
  { id: 5, type: 'project', text: 'Your project "Office Space Design" received 5 new applications', timestamp: new Date(Date.now() - 21600000).toISOString(), read: true },
  { id: 6, type: 'message', text: 'Vikram Reddy replied to your inquiry', timestamp: new Date(Date.now() - 28800000).toISOString(), read: true },
  { id: 7, type: 'booking', text: 'Booking reminder: Consultation with Meera Nair in 2 hours', timestamp: new Date(Date.now() - 43200000).toISOString(), read: true },
  { id: 8, type: 'system', text: 'Your profile verification has been approved ✓', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true },
  { id: 9, type: 'project', text: 'Project "Penthouse Interior" status changed to In Progress', timestamp: new Date(Date.now() - 172800000).toISOString(), read: true },
  { id: 10, type: 'system', text: 'Welcome to ArchConnect! Complete your profile to get started.', timestamp: new Date(Date.now() - 259200000).toISOString(), read: true },
  { id: 11, type: 'message', text: 'Kavya Krishnan shared 3 new project images', timestamp: new Date(Date.now() - 345600000).toISOString(), read: true },
  { id: 12, type: 'offer', text: 'Your saved professional Rahul Kumar is now available for new projects', timestamp: new Date(Date.now() - 432000000).toISOString(), read: true },
];

const iconMap = {
  message: { icon: FiMessageSquare, color: 'text-primary bg-primary/10' },
  booking: { icon: FiCalendar, color: 'text-secondary bg-secondary/10' },
  project: { icon: FiBriefcase, color: 'text-accent bg-accent/10' },
  offer: { icon: FiTag, color: 'text-warning bg-warning/10' },
  system: { icon: FiSettings, color: 'text-text-muted bg-surface' },
};

const Notifications = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState(mockNotifications);

  const filtered = activeTab === 'all' ? notifications : notifications.filter(n => n.type === activeTab);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => setNotifications([]);

  const toggleRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const removeNotif = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-base">Notifications</h1>
              {unreadCount > 0 && <p className="text-sm text-text-muted">{unreadCount} unread</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={markAllRead} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                <FiCheckCircle size={14} /> Mark all read
              </button>
              <button onClick={clearAll} className="text-sm text-text-muted font-medium hover:text-error hover:underline flex items-center gap-1">
                <FiTrash2 size={14} /> Clear all
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 overflow-x-auto pb-2">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id ? 'bg-primary text-white' : 'bg-white text-text-muted hover:text-text-base hover:bg-surface'
                }`}
              >
                <tab.icon size={14} /> {tab.label}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="space-y-2">
            {filtered.map((notif, i) => {
              const { icon: Icon, color } = iconMap[notif.type] || iconMap.system;
              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`flex items-start gap-3 p-4 rounded-lg transition-all cursor-pointer group ${
                    notif.read ? 'bg-white hover:bg-surface' : 'bg-primary/5 border-l-3 border-l-primary'
                  }`}
                  onClick={() => toggleRead(notif.id)}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${notif.read ? 'text-text-muted' : 'text-text-base font-medium'}`}>{notif.text}</p>
                    <p className="text-xs text-text-light mt-1">{formatTimeAgo(notif.timestamp)}</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {!notif.read && <span className="w-2 h-2 bg-primary rounded-full" />}
                    <button onClick={(e) => { e.stopPropagation(); removeNotif(notif.id); }} className="p-1 text-text-light hover:text-error opacity-0 group-hover:opacity-100 transition-all">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <FiBell size={48} className="mx-auto text-border mb-4" />
              <p className="text-lg text-text-muted mb-2">No notifications</p>
              <p className="text-sm text-text-light">You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Notifications;
