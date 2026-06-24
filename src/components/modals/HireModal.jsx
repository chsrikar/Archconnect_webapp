// FILE: src/components/modals/HireModal.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheck, FiBriefcase } from 'react-icons/fi';
import toast from 'react-hot-toast';

const HireModal = ({ isOpen, onClose, professional }) => {
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!professional) return null;

  const handleSubmit = () => {
    setSubmitted(true);
    toast.success(`Hire request sent to ${professional.name}!`);
    setTimeout(() => {
      setSubmitted(false);
      setMessage('');
      onClose();
    }, 2000);
  };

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

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                    <FiCheck className="text-success" size={32} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-text-base mb-2">
                    Request Sent!
                  </h3>
                  <p className="text-text-muted">
                    {professional.name} will respond within {professional.responseTime} hours
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <FiBriefcase className="text-accent" size={28} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-text-base">
                      Hire {professional.name}
                    </h3>
                    <p className="text-sm text-text-muted mt-1">
                      Send a hire request with your project details
                    </p>
                  </div>

                  <div className="bg-surface rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={professional.avatar}
                        alt={professional.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <h4 className="font-semibold text-text-base">{professional.name}</h4>
                        <p className="text-sm text-text-muted capitalize">
                          {professional.type} • {professional.city}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-text-base mb-2">
                      Message (optional)
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your project requirements..."
                      rows={4}
                      className="input-base resize-none"
                    />
                  </div>

                  <button onClick={handleSubmit} className="btn-primary w-full">
                    Send Hire Request
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full mt-3 py-2.5 text-text-muted font-medium hover:text-text-base transition-colors"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HireModal;
