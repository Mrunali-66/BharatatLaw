import React, { useState, useCallback } from 'react';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

// BharatLawHomepage with Indian flag inspired design
const BharatLawHomepage = () => (
  <div className="min-h-screen relative overflow-hidden">
    {/* Tricolor background stripes */}
    <div className="absolute inset-0">
      <div className="h-1/3 bg-gradient-to-r from-orange-500 to-orange-400"></div>
      <div className="h-1/3 bg-white relative">
        {/* Ashoka Chakra in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 relative animate-spin-slow" style={{animation: 'spin 20s linear infinite'}}>
            <div className="w-full h-full border-4 border-blue-600 rounded-full relative">
              {/* 24 spokes of Ashoka Chakra */}
              {[...Array(24)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-0.5 h-8 bg-blue-600 origin-bottom"
                  style={{
                    left: '50%',
                    bottom: '50%',
                    transform: `translateX(-50%) rotate(${i * 15}deg)`
                  }}
                ></div>
              ))}
              <div className="absolute inset-2 border-2 border-blue-500 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-600 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-1/3 bg-gradient-to-r from-green-500 to-green-400"></div>
    </div>

    {/* Floating elements */}
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className={`absolute animate-bounce ${
            i % 3 === 0 ? 'text-orange-400' : i % 3 === 1 ? 'text-blue-600' : 'text-green-500'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            fontSize: `${0.5 + Math.random() * 1}rem`
          }}
        >
          ⚖️
        </div>
      ))}
    </div>

    {/* Main content */}
    <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        {/* Main welcome card */}
        <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border-4 border-gradient-to-r from-orange-400 via-white to-green-400 max-w-4xl mx-auto">
          {/* Decorative top border */}
          <div className="w-full h-2 bg-gradient-to-r from-orange-500 via-blue-600 to-green-500 rounded-full mb-8"></div>
          
          {/* Welcome heading with tricolor text */}
          <h1 className="text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">Welcome</span>
            <br />
            <span className="text-blue-600">to</span>
            <br />
            <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">BharatLaw</span>
          </h1>

          {/* Subtitle */}
          <p className="text-2xl text-gray-700 mb-8 font-medium">
            भारत का न्याय मंच • India's Justice Platform
          </p>

          {/* Success message */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
            <p className="text-xl text-green-800 font-semibold">
              🎉 Authentication Successful! 🎉
            </p>
            <p className="text-green-700 mt-2">
              आपका स्वागत है • You have successfully logged in
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-2xl border-2 border-orange-200">
              <div className="text-4xl mb-3">⚖️</div>
              <h3 className="text-lg font-bold text-orange-800">Justice</h3>
              <p className="text-orange-700">न्याय</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-200">
              <div className="text-4xl mb-3">🏛️</div>
              <h3 className="text-lg font-bold text-blue-800">Law</h3>
              <p className="text-blue-700">कानून</p>
            </div>
            <div className="bg-green-50 p-6 rounded-2xl border-2 border-green-200">
              <div className="text-4xl mb-3">🇮🇳</div>
              <h3 className="text-lg font-bold text-green-800">Bharat</h3>
              <p className="text-green-700">भारत</p>
            </div>
          </div>

          {/* Call to action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
             <Link to="/connect-expert"> Explore Services</ Link>  
            </button>
            <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
           <Link to="/home">Get Legal Help</ Link>  
            </button>
          </div>

          {/* Decorative bottom border */}
          <div className="w-full h-2 bg-gradient-to-r from-orange-500 via-blue-600 to-green-500 rounded-full mt-8"></div>
        </div>

        {/* Footer quote */}
        <div className="mt-8 bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
          <p className="text-lg text-gray-700 italic">
            "सत्यमेव जयते" • "Truth Alone Triumphs"
          </p>
          <p className="text-sm text-gray-600 mt-2">
            - National Motto of India
          </p>
        </div>
      </div>
    </div>

    <style jsx>{`
      @keyframes spin-slow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

// Separate InputField component to prevent re-renders
const InputField = React.memo(({ 
  icon: Icon, 
  type, 
  name, 
  placeholder, 
  value, 
  error, 
  showToggle, 
  onToggle, 
  showPassword,
  onChange 
}) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type={showToggle ? (showPassword ? 'text' : 'password') : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full pl-10 ${showToggle ? 'pr-12' : 'pr-4'} py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
          error ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
        }`}
        autoComplete={
          name === 'email' ? 'email' :
          name === 'password' ? 'current-password' :
          name === 'confirmPassword' ? 'new-password' :
          name === 'firstName' ? 'given-name' :
          name === 'lastName' ? 'family-name' : 'off'
        }
      />
      {showToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          ) : (
            <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          )}
        </button>
      )}
      {error && (
        <div className="flex items-center mt-1 text-red-600 text-sm">
          <AlertCircle className="h-4 w-4 mr-1" />
          {error}
        </div>
      )}
    </div>
  );
});

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 8 && 
           /(?=.*[a-z])/.test(password) && 
           /(?=.*[A-Z])/.test(password) && 
           /(?=.*\d)/.test(password);
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
    }

    // Sign up specific validations
    if (!isLogin) {
      if (!firstName) {
        newErrors.firstName = 'First name is required';
      }
      if (!lastName) {
        newErrors.lastName = 'Last name is required';
      }
      if (!confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFirstName('');
    setLastName('');
    setErrors({});
  };

  // Individual change handlers for each field
  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  }, [errors.email]);

  const handlePasswordChange = useCallback((e) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  }, [errors.password]);

  const handleConfirmPasswordChange = useCallback((e) => {
    setConfirmPassword(e.target.value);
    if (errors.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: '' }));
    }
  }, [errors.confirmPassword]);

  const handleFirstNameChange = useCallback((e) => {
    setFirstName(e.target.value);
    if (errors.firstName) {
      setErrors(prev => ({ ...prev, firstName: '' }));
    }
  }, [errors.firstName]);

  const handleLastNameChange = useCallback((e) => {
    setLastName(e.target.value);
    if (errors.lastName) {
      setErrors(prev => ({ ...prev, lastName: '' }));
    }
  }, [errors.lastName]);

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (isLogin) {
        // Mock login - in real app, replace with actual API call
        console.log('Login attempt:', {
          email: email,
          password: password
        });
        
        // Simulate successful login
        console.log('Login successful');
        setIsAuthenticated(true);
        
      } else {
        // Mock signup - in real app, replace with actual API call
        console.log('Signup attempt:', {
          email: email,
          password: password,
          firstName: firstName,
          lastName: lastName
        });
        
        // Simulate successful signup and auto-login
        console.log('Signup successful');
        setIsAuthenticated(true);
      }
    } catch (error) {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  // If authenticated, show the homepage
  if (isAuthenticated) {
    return <BharatLawHomepage />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-600">
            {isLogin ? 'Sign in to your account' : 'Join us today'}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="space-y-6">
            {/* Sign up fields */}
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  icon={User}
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={firstName}
                  error={errors.firstName}
                  onChange={handleFirstNameChange}
                />
                <InputField
                  icon={User}
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={lastName}
                  error={errors.lastName}
                  onChange={handleLastNameChange}
                />
              </div>
            )}

            {/* Email */}
            <InputField
              icon={Mail}
              type="email"
              name="email"
              placeholder="Email Address"
              value={email}
              error={errors.email}
              onChange={handleEmailChange}
            />

            {/* Password */}
            <InputField
              icon={Lock}
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              error={errors.password}
              showToggle={true}
              onToggle={() => setShowPassword(!showPassword)}
              showPassword={showPassword}
              onChange={handlePasswordChange}
            />

            {/* Confirm Password (Sign up only) */}
            {!isLogin && (
              <InputField
                icon={Lock}
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={confirmPassword}
                error={errors.confirmPassword}
                showToggle={true}
                onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                showPassword={showConfirmPassword}
                onChange={handleConfirmPasswordChange}
              />
            )}

            {/* Password requirements (Sign up only) */}
            {!isLogin && (
              <div className="text-sm text-gray-600">
                <p className="mb-2">Password must contain:</p>
                <div className="space-y-1">
                  <div className={`flex items-center ${validatePassword(password) ? 'text-green-600' : 'text-gray-400'}`}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    At least 8 characters with uppercase, lowercase, and number
                  </div>
                </div>
              </div>
            )}

            {/* Submit Error */}
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-center text-red-700">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  {errors.submit}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {isLogin ? 'Signing In...' : 'Creating Account...'}
                </div>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </div>

          {/* Toggle Form */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button
                type="button"
                onClick={toggleForm}
                className="text-blue-600 hover:text-blue-700 font-semibold underline focus:outline-none"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;