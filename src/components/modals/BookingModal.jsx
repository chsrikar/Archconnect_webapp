// FILE: src/components/modals/BookingModal.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCalendar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const BookingModal = ({ isOpen, onClose, professional }) => {
  if (!professional) return null;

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
            <div className="bg-white rounded-xl shadow-modal max-w-md w-full p-6 relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-text-muted hover:text-text-base transition-colors"
              >
                <FiX size={20} />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <FiCalendar className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-display font-bold text-text-base">
                  Book a Consultation
                </h3>
                <p className="text-sm text-text-muted mt-1">
                  Schedule a session with {professional.name}
                </p>
              </div>

              <div className="bg-surface rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <img
                    src={professional.avatar}
                    alt={professional.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-semibold text-text-base">{professional.name}</h4>
                    <p className="text-sm text-text-muted capitalize">{professional.type}</p>
                  </div>
                </div>
              </div>

              <Link
                to={`/booking/${professional.id}`}
                onClick={onClose}
                className="btn-primary w-full text-center block"
              >
                Choose Date & Time
              </Link>
              <button
                onClick={onClose}
                className="w-full mt-3 py-2.5 text-text-muted font-medium hover:text-text-base transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
