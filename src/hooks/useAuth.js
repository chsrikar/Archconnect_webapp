// FILE: src/hooks/useAuth.js
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

const useAuth = () => {
  const navigate = useNavigate();
  const { user, token, isAuthenticated, login, logout, updateUser, hasRole } = useAuthStore();

  const handleLogin = async (credentials) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login
      const userData = {
        id: 'user-' + Math.random().toString(36).substr(2, 9),
        name: credentials.name || 'John Doe',
        email: credentials.email,
        role: credentials.role || 'client',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(credentials.name || 'John Doe')}&background=2F80ED&color=fff`,
        isVerified: true,
        token: 'mock-jwt-token-' + Date.now(),
      };

      login(userData);
      toast.success('Login successful!');
      
      // Navigate based on role
      if (userData.role === 'admin') {
        navigate('/admin');
      } else if (['architect', 'designer', 'firm'].includes(userData.role)) {
        navigate('/dashboard/pro');
      } else {
        navigate('/dashboard/client');
      }
      
      return userData;
    } catch (error) {
      toast.error('Login failed. Please try again.');
      throw error;
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSignup = async (userData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = {
        id: 'user-' + Math.random().toString(36).substr(2, 9),
        ...userData,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=2F80ED&color=fff`,
        isVerified: false,
        token: 'mock-jwt-token-' + Date.now(),
      };

      login(newUser);
      toast.success('Account created successfully!');
      
      // Navigate based on role
      if (['architect', 'designer', 'firm'].includes(newUser.role)) {
        navigate('/dashboard/pro');
      } else {
        navigate('/dashboard/client');
      }
      
      return newUser;
    } catch (error) {
      toast.error('Signup failed. Please try again.');
      throw error;
    }
  };

  const updateProfile = async (updates) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      updateUser(updates);
      toast.success('Profile updated successfully');
      return true;
    } catch (error) {
      toast.error('Failed to update profile');
      throw error;
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    hasRole,
    login: handleLogin,
    logout: handleLogout,
    signup: handleSignup,
    updateProfile,
  };
};

export default useAuth;
