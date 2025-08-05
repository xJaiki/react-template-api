import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Lock, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Auth = () => {
  const { t } = useTranslation();
  const { login, register, isLoading } = useAuth();
  
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      return;
    }

    if (isLoginMode) {
      await login(formData);
    } else {
      const result = await register(formData);
      if (result.success) {
        setIsLoginMode(true);
        setFormData({ username: '', password: '' });
      }
    }
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setFormData({ username: '', password: '' });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="py-24">
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-gray-100 flex items-center justify-center px-4">
          <div className="max-w-md w-full space-y-8">
            <div className="text-center">
              <div className="mx-auto h-12 w-12 bg-rose-600 rounded-full flex items-center justify-center mb-4">
                {isLoginMode ? (
                  <LogIn className="h-6 w-6 text-white" />
                ) : (
                  <UserPlus className="h-6 w-6 text-white" />
                )}
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                {isLoginMode ? t('auth.loginTitle') : t('auth.registerTitle')}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                {isLoginMode ? t('auth.loginSubtitle') : t('auth.registerSubtitle')}
              </p>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                {/* Username Field */}
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('auth.username')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      value={formData.username}
                      onChange={handleInputChange}
                      required
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-rose-500 focus:border-rose-500 transition-colors"
                      placeholder={t('auth.usernamePlaceholder')}
                    />
                  </div>
                </div>
                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('auth.password')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-rose-500 focus:border-rose-500 transition-colors"
                      placeholder={t('auth.passwordPlaceholder')}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isLoading || !formData.username || !formData.password}
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-rose-600 hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      {isLoginMode ? (
                        <LogIn className="h-5 w-5 mr-2" />
                      ) : (
                        <UserPlus className="h-5 w-5 mr-2" />
                      )}
                      {isLoginMode ? t('auth.loginButton') : t('auth.registerButton')}
                    </>
                  )}
                </button>
              </div>
              {/* Mode Toggle */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-sm text-rose-600 hover:text-rose-500 transition-colors"
                >
                  {isLoginMode ? t('auth.switchToRegister') : t('auth.switchToLogin')}
                </button>
              </div>
            </form>
            {/* Demo Information */}
            <div className="mt-8 p-4 bg-blue-50 rounded-md">
              <h3 className="text-sm font-medium text-blue-900 mb-2">
                {t('auth.demoTitle')}
              </h3>
              <p className="text-xs text-blue-700">
                {t('auth.demoDescription')}
              </p>
              <div className="mt-2 text-xs text-blue-600">
                <p><strong>POST</strong> /api/auth/login</p>
                <p><strong>POST</strong> /api/auth/register</p>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Auth;
