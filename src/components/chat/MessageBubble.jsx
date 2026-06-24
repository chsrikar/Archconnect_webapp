// FILE: src/components/chat/MessageBubble.jsx
import React from 'react';
import { FiCheck, FiCheckCircle } from 'react-icons/fi';
import { format } from 'date-fns';

const MessageBubble = ({ message, isSent }) => {
  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-3`}>
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
          isSent
            ? 'bg-primary text-white rounded-br-sm'
            : 'bg-surface text-text-base rounded-bl-sm'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
        <div className={`flex items-center justify-end gap-1 mt-1 ${
          isSent ? 'text-white/70' : 'text-text-light'
        }`}>
          <span className="text-xs">
            {format(new Date(message.timestamp), 'p')}
          </span>
          {isSent && (
            message.read
              ? <FiCheckCircle size={12} />
              : <FiCheck size={12} />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
