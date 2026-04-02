import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MdLocationOn, 
  MdFavorite, 
  MdPeople, 
  MdBloodtype,
  FaHeart,
  FaMapMarkerAlt,
  FaPhoneAlt
} from 'react-icons/all';

const LandingPage = () => {
  const stats = [
    { value: '5,247+', label: 'Active Donors', icon: MdPeople },
    { value: '1,892', label: 'Lives Saved', icon: FaHeart },
    { value: '24/7', label: 'Emergency Response', icon: FaPhoneAlt },
  ];

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      text: "Saved my patient's life within 2 hours! LifeLink is a game-changer.",
      role: "Senior Doctor, Apollo Hospital"
    },
    {
      name: "Rahul K.",
      text: "Donated blood and felt proud. Easy interface and quick matching.",
      role: "Regular Donor"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white px-4 py-3 text-center text-sm font-medium animate-pulse">
        🚨 EMERGENCY BLOOD REQUESTS ACTIVE - Donors, please check your notifications!
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-blue-500/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium">
                <MdBloodtype className="mr-2" /> LifeLink AI Matching
              </div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-red-600 via-red-500 to-blue-600 bg-clip-text text-transparent leading-tight">
                Save Lives Faster
                <span className="block text-4xl md:text-5xl">with Smart Blood Matching</span>
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed max-w-lg">
                Connect with nearby donors instantly. AI-powered matching based on location, 
                availability, and blood type. Every second counts.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/search"
                  className="group flex items-center justify-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold text-lg rounded-2xl shadow-2xl hover:shadow-red-500/25 transform hover:-translate-y-1 transition-all duration-300 max-w-sm"
                >
                  <FaMapMarkerAlt className="mr-3 group-hover:scale-110 transition-transform" />
                  Find Blood Now
                </Link>
                <Link
                  to="/donor/register"
                  className="group flex items-center justify-center px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-900 font-semibold text-lg rounded-2xl border-2 border-white/50 hover:bg-white hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 max-w-sm"
                >
                  <MdFavorite className="mr-3 group-hover:scale-110 transition-transform" />
                  Become a Donor
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                      <Icon className="w-12 h-12 text-red-500 mx-auto mb-4" />
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-gray-600">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-red-500/10 to-blue-500/10 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/30">
                <div className="grid grid-cols-2 gap-8">
                  <div className="flex flex-col items-center p-6 bg-white/50 rounded-2xl">
                    <MdLocationOn className="w-16 h-16 text-red-500 mb-4" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">2.4 km</div>
                      <div className="text-sm text-gray-600">Nearest Donor</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center p-6 bg-white/50 rounded-2xl">
                    <MdBloodtype className="w-16 h-16 text-blue-500 mb-4" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">O+</div>
                      <div className="text-sm text-gray-600">Available Now</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Choice Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">What do you want to do?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link
              to="/donor/register"
              className="group relative bg-gradient-to-br from-red-500 to-red-600 text-white p-12 rounded-3xl shadow-2xl hover:shadow-red-500/50 transform hover:-translate-y-4 transition-all duration-500 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
              <MdFavorite className="w-24 h-24 mx-auto mb-6 opacity-75 group-hover:opacity-100 transition-all duration-500" />
              <h3 className="text-3xl font-bold mb-4 relative z-10">I Want to Donate</h3>
              <p className="text-xl opacity-90 relative z-10">Join thousands of heroes saving lives</p>
            </Link>
            <Link
              to="/search"
              className="group relative bg-gradient-to-br from-blue-500 to-blue-600 text-white p-12 rounded-3xl shadow-2xl hover:shadow-blue-500/50 transform hover:-translate-y-4 transition-all duration-500 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
              <FaMapMarkerAlt className="w-24 h-24 mx-auto mb-6 opacity-75 group-hover:opacity-100 transition-all duration-500" />
              <h3 className="text-3xl font-bold mb-4 relative z-10">I Need Blood</h3>
              <p className="text-xl opacity-90 relative z-10">Find nearby donors instantly</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-white/50 to-red-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by Medical Professionals</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from those who saved and were saved by LifeLink
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/50">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <FaHeart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-900 leading-relaxed">"{testimonial.text}"</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="mx-2">•</div>
                  <div className="text-gray-500 italic">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MdBloodtype className="w-24 h-24 mx-auto mb-8 opacity-75" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Emergency Blood Request?</h2>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
            Every minute counts. Get matched with nearby donors instantly.
          </p>
          <Link
            to="/search"
            className="inline-flex items-center px-12 py-6 bg-white text-red-600 font-bold text-xl rounded-3xl shadow-2xl hover:shadow-white/50 transform hover:-translate-y-2 transition-all duration-300 hover:scale-105"
          >
            🚨 EMERGENCY REQUEST
            <FaPhoneAlt className="ml-3" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;