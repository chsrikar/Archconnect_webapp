import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error for this field
    setErrors({
      ...errors,
      [e.target.name]: '',
    })
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()

    if (Object.keys(newErrors).length === 0) {
      // Store user data
      localStorage.setItem('userRole', formData.role)
      localStorage.setItem('userName', formData.fullName)
      localStorage.setItem('userEmail', formData.email)

      // Redirect based on role
      switch (formData.role) {
        case 'user':
          navigate('/user/dashboard')
          break
        case 'architect':
          navigate('/architect/dashboard')
          break
        case 'dealer':
          navigate('/dealer/dashboard')
          break
        default:
          navigate('/')
      }
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center blueprint-bg p-4">
      <div className="w-full max-w-md fade-in">
        <div className="glass-card rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-architectural text-primary mb-2">
              Join ArchConnect
            </h1>
            <p className="text-gray-600">Create your account and start building</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-accent transition-colors ${
                  errors.fullName ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="John Doe"
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-accent transition-colors ${
                  errors.email ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-accent transition-colors ${
                  errors.password ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-accent transition-colors ${
                  errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                I am a...
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'user' })}
                  style={formData.role === 'user' ? {
                    backgroundColor: '#000000',
                    color: '#FFFFFF',
                    borderColor: '#000000',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                  } : {}}
                  className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                    formData.role === 'user'
                      ? ''
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Client
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'architect' })}
                  style={formData.role === 'architect' ? {
                    backgroundColor: '#000000',
                    color: '#FFFFFF',
                    borderColor: '#000000',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                  } : {}}
                  className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                    formData.role === 'architect'
                      ? ''
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Architect
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'interior' })}
                  style={formData.role === 'interior' ? {
                    backgroundColor: '#000000',
                    color: '#FFFFFF',
                    borderColor: '#000000',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                  } : {}}
                  className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                    formData.role === 'interior'
                      ? ''
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Interior Designer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'dealer' })}
                  style={formData.role === 'dealer' ? {
                    backgroundColor: '#000000',
                    color: '#FFFFFF',
                    borderColor: '#000000',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                  } : {}}
                  className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                    formData.role === 'dealer'
                      ? ''
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Dealer
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                backgroundColor: '#000000',
                color: '#FFFFFF',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
              }}
              className="w-full py-3 rounded-xl font-semibold hover:scale-105 transition-transform btn-hover"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-accent font-semibold hover:underline"
              >
                Login here
              </button>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-primary hover:text-accent transition-colors font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default Register
