// FILE: src/components/chat/ChatWindow.jsx
import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiPaperclip, FiSmile, FiImage, FiCalendar } from 'react-icons/fi';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { format, isToday, isYesterday } from 'date-fns';

const DateSeparator = ({ date }) => {
  const d = new Date(date);
  let label = format(d, 'MMMM d, yyyy');
  if (isToday(d)) label = 'Today';
  if (isYesterday(d)) label = 'Yesterday';

  return (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-border" />
      <span className="text-xs text-text-light font-medium">{label}</span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
};

const ChatWindow = ({ messages = [], currentUserId, otherUser, onSendMessage }) => {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage?.(inputText);
    setInputText('');

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000 + Math.random() * 3000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Group messages by date
  let lastDate = null;
  const messageElements = [];
  messages.forEach((msg, idx) => {
    const msgDate = format(new Date(msg.timestamp), 'yyyy-MM-dd');
    if (msgDate !== lastDate) {
      messageElements.push(<DateSeparator key={`date-${msgDate}`} date={msg.timestamp} />);
      lastDate = msgDate;
    }
    messageElements.push(
      <MessageBubble
        key={msg.id || idx}
        message={msg}
        isSent={msg.senderId === currentUserId}
      />
    );
  });

  return (
    <div className="flex flex-col h-full">
      {/* Pinned Context Bar */}
      {otherUser && (
        <div className="px-4 py-3 border-b border-border bg-white flex items-center gap-3">
          <img
            src={otherUser.avatar}
            alt={otherUser.name}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <h4 className="font-semibold text-sm text-text-base">{otherUser.name}</h4>
            <p className="text-xs text-text-muted capitalize">{otherUser.type}</p>
          </div>
          <span className="ml-auto w-2 h-2 rounded-full bg-success" title="Online" />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {messageElements}
        {isTyping && <TypingIndicator name={otherUser?.name} />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="px-4 py-3 border-t border-border bg-white">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <button className="p-2 text-text-muted hover:text-primary transition-colors rounded-full hover:bg-surface" title="Emoji">
              <FiSmile size={18} />
            </button>
            <button className="p-2 text-text-muted hover:text-primary transition-colors rounded-full hover:bg-surface" title="Attach file">
              <FiPaperclip size={18} />
            </button>
            <button className="p-2 text-text-muted hover:text-primary transition-colors rounded-full hover:bg-surface hidden sm:block" title="Send image">
              <FiImage size={18} />
            </button>
            <button className="p-2 text-text-muted hover:text-primary transition-colors rounded-full hover:bg-surface hidden sm:block" title="Schedule meeting">
              <FiCalendar size={18} />
            </button>
          </div>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 bg-surface rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`p-2.5 rounded-full transition-all ${
              inputText.trim()
                ? 'bg-primary text-white hover:bg-primary-dark'
                : 'bg-surface text-text-light cursor-not-allowed'
            }`}
          >
            <FiSend size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
