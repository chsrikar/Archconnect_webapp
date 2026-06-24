// FILE: src/pages/messaging/Messages.jsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiFilter, FiInfo, FiPhone, FiVideo, FiMoreVertical, FiFile, FiImage as FiImageIcon, FiCalendar, FiFlag } from 'react-icons/fi';
import ChatWindow from '../../components/chat/ChatWindow';
import { conversations } from '../../data';
import { formatChatDate, formatTimeAgo } from '../../utils/formatters';
import PageTransition from '../../components/animations/PageTransition';
import useAuthStore from '../../store/authStore';

const Messages = () => {
  const { user } = useAuthStore();
  const [selectedConvId, setSelectedConvId] = useState(conversations[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(false);

  const filteredConversations = useMemo(() => {
    let filtered = [...conversations];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(c =>
        c.participantName.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q)
      );
    }
    if (showUnreadOnly) {
      filtered = filtered.filter(c => c.unreadCount > 0);
    }
    // Sort: pinned first, then by last message time
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.lastMessageTime) - new Date(a.lastMessageTime);
    });
  }, [searchQuery, showUnreadOnly]);

  const selectedConv = conversations.find(c => c.id === selectedConvId);

  const handleSendMessage = (text) => {
    // In a real app, this would call an API
    console.log('Send message:', text, 'to conversation:', selectedConvId);
  };

  return (
    <PageTransition>
      <div className="h-[calc(100vh-64px)] bg-white flex">
        {/* Left Panel - Conversation List */}
        <div className="w-80 border-r border-border flex flex-col flex-shrink-0 hidden md:flex">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <h2 className="text-xl font-display font-bold text-text-base mb-3">Messages</h2>
            <div className="relative mb-2">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-surface rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowUnreadOnly(false)}
                className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${!showUnreadOnly ? 'bg-primary text-white' : 'bg-surface text-text-muted hover:text-text-base'}`}
              >
                All
              </button>
              <button
                onClick={() => setShowUnreadOnly(true)}
                className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${showUnreadOnly ? 'bg-primary text-white' : 'bg-surface text-text-muted hover:text-text-base'}`}
              >
                Unread
              </button>
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => { setSelectedConvId(conv.id); }}
                className={`w-full flex items-center gap-3 p-4 text-left border-b border-border/50 hover:bg-surface transition-colors ${
                  conv.id === selectedConvId ? 'bg-primary/5 border-l-3 border-l-primary' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
                  <img src={conv.participantAvatar} alt={conv.participantName} className="w-11 h-11 rounded-full" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-success border-2 border-white rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h4 className={`text-sm truncate ${conv.unreadCount > 0 ? 'font-bold text-text-base' : 'font-medium text-text-base'}`}>
                      {conv.participantName}
                    </h4>
                    <span className="text-xs text-text-light flex-shrink-0 ml-2">{formatChatDate(conv.lastMessageTime)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'text-text-base font-medium' : 'text-text-muted'}`}>
                      {conv.lastMessage}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="bg-primary text-white text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center ml-2 flex-shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                  {conv.projectTitle && (
                    <span className="text-xs text-primary mt-0.5 block truncate">{conv.projectTitle}</span>
                  )}
                </div>
              </button>
            ))}
            {filteredConversations.length === 0 && (
              <div className="p-8 text-center text-text-muted text-sm">No conversations found</div>
            )}
          </div>
        </div>

        {/* Center Panel - Chat Window */}
        <div className="flex-1 flex flex-col min-w-0">
          {selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-white">
                <div className="flex items-center gap-3">
                  <img src={selectedConv.participantAvatar} alt={selectedConv.participantName} className="w-9 h-9 rounded-full" />
                  <div>
                    <h3 className="font-semibold text-sm text-text-base">{selectedConv.participantName}</h3>
                    <p className="text-xs text-success">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-text-muted hover:text-primary rounded-full hover:bg-surface transition-colors" title="Voice call"><FiPhone size={16} /></button>
                  <button className="p-2 text-text-muted hover:text-primary rounded-full hover:bg-surface transition-colors" title="Video call"><FiVideo size={16} /></button>
                  <button onClick={() => setShowInfoPanel(!showInfoPanel)} className={`p-2 rounded-full transition-colors ${showInfoPanel ? 'text-primary bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-surface'}`} title="Info">
                    <FiInfo size={16} />
                  </button>
                </div>
              </div>

              {/* Chat + Info */}
              <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 flex flex-col min-w-0">
                  <ChatWindow
                    messages={selectedConv.messages}
                    currentUserId="client-1"
                    otherUser={{
                      name: selectedConv.participantName,
                      avatar: selectedConv.participantAvatar,
                      type: selectedConv.participantType,
                    }}
                    onSendMessage={handleSendMessage}
                  />
                </div>

                {/* Right Panel - Conversation Info */}
                <AnimatePresence>
                  {showInfoPanel && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 280, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      className="border-l border-border bg-white overflow-hidden flex-shrink-0 hidden lg:block"
                    >
                      <div className="w-[280px] p-4 overflow-y-auto h-full">
                        {/* Profile */}
                        <div className="text-center mb-6">
                          <img src={selectedConv.participantAvatar} alt="" className="w-16 h-16 rounded-full mx-auto mb-2" />
                          <h4 className="font-semibold text-text-base">{selectedConv.participantName}</h4>
                          <p className="text-xs text-text-muted capitalize">{selectedConv.participantType}</p>
                        </div>

                        {/* Project Context */}
                        {selectedConv.projectTitle && (
                          <div className="mb-4">
                            <h5 className="text-xs font-semibold text-text-muted uppercase mb-2">Project</h5>
                            <div className="bg-surface rounded-lg p-3">
                              <p className="text-sm font-medium text-text-base">{selectedConv.projectTitle}</p>
                            </div>
                          </div>
                        )}

                        {/* Quick Actions */}
                        <div className="mb-4">
                          <h5 className="text-xs font-semibold text-text-muted uppercase mb-2">Quick Actions</h5>
                          <div className="space-y-1">
                            <button className="w-full text-left text-sm text-text-base hover:text-primary hover:bg-surface p-2 rounded-md transition-colors flex items-center gap-2">
                              <FiCalendar size={14} /> Book Consultation
                            </button>
                            <button className="w-full text-left text-sm text-text-base hover:text-primary hover:bg-surface p-2 rounded-md transition-colors flex items-center gap-2">
                              <FiFlag size={14} /> Report
                            </button>
                          </div>
                        </div>

                        {/* Shared Media */}
                        <div>
                          <h5 className="text-xs font-semibold text-text-muted uppercase mb-2">Shared Media</h5>
                          <div className="grid grid-cols-3 gap-1">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                              <div key={i} className="aspect-square bg-surface rounded-md overflow-hidden">
                                <img
                                  src={`https://picsum.photos/seed/shared-${selectedConv.id}-${i}/100/100`}
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-text-muted">
              <div className="text-center">
                <FiSearch size={48} className="mx-auto mb-4 text-border" />
                <p className="text-lg font-medium">Select a conversation</p>
                <p className="text-sm">Choose from your existing conversations to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Messages;
