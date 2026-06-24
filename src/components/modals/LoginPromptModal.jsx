// FILE: src/components/modals/LoginPromptModal.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiX, FiLock } from 'react-icons/fi';

const LoginPromptModal = ({ isOpen, onClose, message = 'Please log in to continue' }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-overlay z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-xl shadow-modal max-w-sm w-full p-6 relative text-center">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-text-muted hover:text-text-base transition-colors"
              >
                <FiX size={20} />
              </button>

              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <FiLock className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-text-base mb-2">
                Login Required
              </h3>
              <p className="text-text-muted mb-6">{message}</p>

              <Link
                to="/login"
                onClick={onClose}
                className="btn-primary w-full text-center block mb-3"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                onClick={onClose}
                className="btn-outline w-full text-center block"
              >
                Create Account
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LoginPromptModal;
