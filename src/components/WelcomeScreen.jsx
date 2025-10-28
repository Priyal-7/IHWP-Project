import React, { useState } from 'react';
import { User, Plus, ArrowRight, Settings, Sparkles, Heart, Zap } from 'lucide-react';

export default function WelcomeScreen({ users, onCreateUser, onLogin, onAdminAccess }) {
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [newUser, setNewUser] = useState({ name: '', age: '', gender: '' });

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (newUser.name.trim()) {
      onCreateUser(newUser);
      setNewUser({ name: '', age: '', gender: '' });
      setShowNewUserForm(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      onAdminAccess();
      setAdminPassword('');
      setShowAdminLogin(false);
    } else {
      alert('Incorrect password. Please try again.');
      setAdminPassword('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="relative inline-block mb-8">
          <div className="w-32 h-32 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl flex items-center justify-center shadow-2xl animate-float">
            <span className="text-white font-bold text-6xl">W</span>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
          <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <h1 className="text-6xl font-bold gradient-text mb-6">
          WellnessFlow
        </h1>
        <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover your unique constitution and embark on a personalized wellness journey 
          powered by ancient Ayurvedic wisdom
        </p>
        
        {/* Feature highlights */}
        <div className="flex justify-center space-x-8 mt-12">
          <div className="flex items-center space-x-2 text-gray-600">
            <Heart className="w-5 h-5 text-pink-500" />
            <span className="font-semibold">Personalized</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Zap className="w-5 h-5 text-purple-500" />
            <span className="font-semibold">Quick Assessment</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Sparkles className="w-5 h-5 text-orange-500" />
            <span className="font-semibold">Modern Design</span>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-12 shadow-2xl">
        {!showNewUserForm ? (
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Begin Your Journey</h2>
            
            {/* Existing Users */}
            {users.length > 0 && (
              <div className="mb-12">
                <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Welcome Back</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {users.map(user => (
                    <button
                      key={user.id}
                      onClick={() => onLogin(user)}
                      className="group p-6 bg-gradient-to-r from-white to-purple-50 rounded-2xl hover:from-purple-50 hover:to-pink-50 transition-all duration-300 border border-purple-100 hover:border-purple-200 hover:shadow-lg transform hover:scale-105"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:animate-pulse">
                          <User className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-left flex-1">
                          <div className="font-bold text-gray-900 text-lg">{user.name}</div>
                          <div className="text-sm text-gray-500">
                            {user.constitution ? `${user.constitution} Constitution` : 'No assessment yet'}
                          </div>
                          <div className="text-xs text-gray-400">
                            Joined {new Date(user.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          {user.constitution && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                              ✓ Assessed
                            </span>
                          )}
                          {user.nutritionPlan && (
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                              ✓ Nutrition
                            </span>
                          )}
                        </div>
                        <ArrowRight className="w-5 h-5 text-purple-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => setShowNewUserForm(true)}
                className="group flex items-center justify-center space-x-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6 px-12 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-bold text-xl shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="w-6 h-6" />
                <span>Start New Journey</span>
              </button>
              
              <button
                onClick={() => setShowAdminLogin(true)}
                className="group flex items-center justify-center space-x-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white py-6 px-12 rounded-2xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300 font-bold text-xl shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Settings className="w-6 h-6" />
                <span>Admin Panel</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Create Your Profile</h2>
            <form onSubmit={handleCreateUser} className="space-y-8 max-w-2xl mx-auto">
              <div>
                <label className="block text-xl font-semibold text-gray-700 mb-4">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  className="w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-lg"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xl font-semibold text-gray-700 mb-4">
                    Age
                  </label>
                  <input
                    type="number"
                    value={newUser.age}
                    onChange={(e) => setNewUser({...newUser, age: e.target.value})}
                    className="w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-lg"
                    placeholder="Your age"
                  />
                </div>
                
                <div>
                  <label className="block text-xl font-semibold text-gray-700 mb-4">
                    Gender
                  </label>
                  <select
                    value={newUser.gender}
                    onChange={(e) => setNewUser({...newUser, gender: e.target.value})}
                    className="w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-lg"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 pt-8">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6 px-8 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-bold text-xl shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Create Profile & Continue
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewUserForm(false)}
                  className="px-8 py-6 border-2 border-purple-300 text-purple-700 rounded-2xl hover:bg-purple-50 transition-all duration-300 font-bold text-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Admin Login Form */}
        {showAdminLogin && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-md flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full mx-4 border-2 border-purple-200">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Access</h2>
                <p className="text-gray-600 text-sm">Enter password to access admin panel</p>
              </div>
              
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300"
                    placeholder="Enter admin password"
                    required
                    autoFocus
                  />
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-4 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300 font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Access Admin Panel
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowAdminLogin(false); setAdminPassword(''); }}
                    className="px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300 font-semibold text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}