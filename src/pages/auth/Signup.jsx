// FILE: src/pages/auth/Signup.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import { USER_ROLES } from '../../utils/constants';

const Signup = () => {
  const { signup } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    city: '',
    termsAccepted: false,
  });
  const [loading, setLoading] = useState(false);

  const roles = [
    {
      value: USER_ROLES.CLIENT,
      title: 'Homeowner/Client',
      icon: '🏠',
      description: 'Looking to hire professionals for your project',
    },
    {
      value: USER_ROLES.ARCHITECT,
      title: 'Architect',
      icon: '📐',
      description: 'Licensed architect offering design services',
    },
    {
      value: USER_ROLES.DESIGNER,
      title: 'Interior Designer',
      icon: '🛋️',
      description: 'Interior design professional',
    },
    {
      value: USER_ROLES.FIRM,
      title: 'Design Firm',
      icon: '🏢',
      description: 'Architecture or design company',
    },
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setStep(2);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signup({
        ...formData,
        role: selectedRole,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s <= step ? 'bg-primary w-24' : 'bg-border w-16'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-text-muted">
            Step {step} of 2
          </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-display font-bold text-text-base mb-2">
                  Choose Your Role
                </h2>
                <p className="text-text-muted">
                  Select how you want to use ArchConnect
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {roles.map((role) => (
                  <motion.button
                    key={role.value}
                    onClick={() => handleRoleSelect(role.value)}
                    className={`card-hover text-left p-6 ${
                      selectedRole === role.value ? 'ring-2 ring-primary' : ''
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-4xl mb-4">{role.icon}</div>
                    <h3 className="text-xl font-semibold text-text-base mb-2">
                      {role.title}
                    </h3>
                    <p className="text-text-muted">{role.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <button
                onClick={() => setStep(1)}
                className="flex items-center text-primary mb-6 hover:text-primary-dark"
              >
                <FiArrowLeft className="mr-2" />
                Back to role selection
              </button>

              <div className="bg-white rounded-lg shadow-card p-8">
                <h2 className="text-2xl font-display font-bold text-text-base mb-6">
                  Create Your Account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-base mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input-base"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-base mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-base"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-base mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-base"
                        placeholder="+91"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-base mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="input-base"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-base mb-2">
                        Password *
                      </label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="input-base"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-base mb-2">
                        Confirm Password *
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="input-base"
                        required
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="termsAccepted"
                      checked={formData.termsAccepted}
                      onChange={handleChange}
                      className="mt-1"
                      required
                    />
                    <span className="text-sm text-text-muted">
                      I agree to the{' '}
                      <Link to="/" className="text-primary hover:underline">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="/" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading || !formData.termsAccepted}
                    className="btn-primary w-full flex items-center justify-center"
                  >
                    {loading ? (
                      'Creating Account...'
                    ) : (
                      <>
                        Create Account
                        <FiArrowRight className="ml-2" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center text-text-muted">
                  Already have an account?{' '}
                  <Link to="/login" className="text-primary font-semibold hover:text-primary-dark">
                    Log in
                  </Link>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Signup;
