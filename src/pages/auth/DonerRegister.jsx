import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  MdBloodtype, 
  MdLocationOn, 
  MdCalendarToday,
  MdCheckCircle,
  MdVisibility,
  MdVisibilityOff,
  MdArrowBack
} from 'react-icons/md';
import { useAuthStore } from '../../stores/authStore';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

const DonorRegister = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [location, setLocation] = useState('');
  const [availability, setAvailability] = useState(true);
  const [healthDeclaration, setHealthDeclaration] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();

  const watchPassword = watch('password');

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          setLocation(`Detected: ${lat.toFixed(2)}°, ${lon.toFixed(2)}°`);
          toast.success('Location detected!');
        },
        (error) => {
          toast.error('Please enter location manually');
        }
      );
    } else {
      toast.error('Geolocation not supported');
    }
  };

  const onSubmit = async (data) => {
    if (!healthDeclaration) {
      toast.error('Please accept the health declaration');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call with Firebase-like delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Save to localStorage for demo (simulates Firestore)
      const userData = {
        ...data,
        location,
        availability,
        healthDeclaration,
        lastDonation: data.lastDonation || null,
        id: `donor_${Date.now()}`,
        userType: 'donor',
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('currentUser', JSON.stringify(userData));
      localStorage.setItem('userType', 'donor');
      
      // Update Zustand store
      setUser(userData.id, 'donor');
      
      toast.success('✅ Registration successful! Welcome to LifeLink!');
      navigate('/donor/dashboard');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-600 hover:text-red-600 mb-8 font-medium transition-colors"
        >
          <MdArrowBack className="mr-2" />
          Back to Home
        </Link>

        {/* Card */}
        <div className="bg-white/90 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/50">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <MdBloodtype className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">
              Become a Donor
            </h1>
            <p className="text-gray-600">Join LifeLink and save lives</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
              <input
                {...register('name', { required: 'Name is required' })}
                type="text"
                className={`w-full px-4 py-3 border-2 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 ${
                  errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            {/* Blood Group */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group *</label>
              <select
                {...register('bloodGroup', { required: 'Please select blood group' })}
                className={`w-full px-4 py-3 border-2 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 bg-white ${
                  errors.bloodGroup ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <option value="">Select Blood Group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
              {errors.bloodGroup && <p className="mt-1 text-sm text-red-600">{errors.bloodGroup.message}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
              <input
                {...register('phone', { 
                  required: 'Phone number is required',
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message: 'Enter valid 10-digit phone number'
                  }
                })}
                type="tel"
                className={`w-full px-4 py-3 border-2 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 ${
                  errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="9876543210"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            {/* Email (Optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email (Optional)</label>
              <input
                {...register('email', {
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: 'Enter valid email'
                  }
                })}
                type="email"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 hover:border-gray-300"
                placeholder="your.email@example.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
              <div className="relative">
                <input
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  type={showPassword ? 'text' : 'password'}
                  className={`w-full pr-12 pl-4 py-3 border-2 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 ${
                    errors.password ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
              <div className="relative">
                <input
                  {...register('confirmPassword', {
                    required: 'Please confirm password',
                    validate: (value) => value === watchPassword || 'Passwords do not match'
                  })}
                  type={showConfirmPassword ? 'text' : 'password'}
                  className={`w-full pr-12 pl-4 py-3 border-2 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 ${
                    errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  placeholder="Confirm password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
              <div className="flex gap-2">
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Area or Coordinates"
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 hover:border-gray-300"
                />
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  className="px-4 py-3 bg-red-600 text-white rounded-2xl hover:bg-red-700 transition-all flex items-center justify-center shadow-lg hover:shadow-xl"
                >
                  <MdLocationOn />
                </button>
              </div>
              {location === '' && <p className="mt-1 text-sm text-gray-500">Click location icon or enter manually</p>}
            </div>

            {/* Last Donation Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Donation Date (Optional)</label>
              <input
                {...register('lastDonation')}
                type="date"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 hover:border-gray-300 bg-white"
                max={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Availability Toggle */}
            <div className="flex items-center p-4 bg-blue-50 rounded-2xl border-2 border-blue-100">
              <div className="flex items-center">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-all duration-300 ${
                    availability 
                      ? 'bg-green-500 border-green-500 shadow-md transform scale-110' 
                      : 'bg-white border-gray-300'
                  }`}
                >
                  {availability && <MdCheckCircle className="w-3 h-3 text-white" />}
                </div>
                <span className="font-medium text-gray-900">I'm available to donate immediately</span>
              </div>
              <button
                type="button"
                onClick={() => setAvailability(!availability)}
                className="ml-auto p-2 rounded-xl hover:bg-blue-100 transition-colors"
              >
                {availability ? (
                  <MdCheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <MdCheckCircle className="w-6 h-6 text-gray-400" />
                )}
              </button>
            </div>

            {/* Health Declaration */}
            <div className="flex items-start p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border-2 border-yellow-200">
              <label className="flex items-start cursor-pointer w-full">
                <input
                  type="checkbox"
                  checked={healthDeclaration}
                  onChange={(e) => setHealthDeclaration(e.target.checked)}
                  className="mt-1 h-5 w-5 text-yellow-600 focus:ring-yellow-500 border-yellow-300 rounded"
                />
                <span className="ml-3 text-sm leading-6">
                  I declare that I am in good health, above 18 years, weigh more than 50kg, 
                  and haven't donated blood in the last 90 days. *
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-2xl font-bold text-lg shadow-2xl transform transition-all duration-300 flex items-center justify-center space-x-3 ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 hover:shadow-red-500/25 hover:-translate-y-1 hover:scale-[1.02]'
              } text-white`}
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <MdBloodtype className="w-6 h-6" />
                  <span>Register as Donor</span>
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Already registered?{' '}
              <Link to="/donor/login" className="font-semibold text-red-600 hover:text-red-700 transition-colors">
                Login here
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Note */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-2xl text-center text-sm text-blue-800">
          💡 <strong>Demo Mode:</strong> Uses localStorage. Perfect for hackathons!
        </div>
      </div>
    </div>
  );
};

export default DonorRegister;