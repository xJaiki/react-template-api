import { useState } from 'react';
import { toast } from 'react-hot-toast';
import authService from '../services/authService';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const result = await authService.login(credentials);
      
      if (result.success) {
        setUser(result.data);
        toast.success('Login successful!');
        return { success: true };
      } else {
        toast.error(result.error || 'Login failed');
        return { success: false, error: result.error };
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (credentials) => {
    setIsLoading(true);
    try {
      const result = await authService.register(credentials);
      
      if (result.success) {
        toast.success('Registration successful!');
        return { success: true };
      } else {
        toast.error(result.error || 'Registration failed');
        return { success: false, error: result.error };
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  return {
    user,
    isLoading,
    login,
    register,
    logout,
  };
};
