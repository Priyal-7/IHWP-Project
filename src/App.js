import React, { useState, useEffect } from 'react';
import { Menu, X, LogOut, User } from 'lucide-react';
import './App.css';

// Import components
import WelcomeScreen from './components/WelcomeScreen';
import UserDashboard from './components/UserDashboard';
import ConstitutionAssessment from './components/ConstitutionAssessment';
import NutritionGuide from './components/NutritionGuide';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState('welcome');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Load data on mount
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem('ayurvedaUsers') || '[]');
    setUsers(savedUsers);
    setIsLoading(false);
  }, []);

  // Save users when they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('ayurvedaUsers', JSON.stringify(users));
    }
  }, [users, isLoading]);

  const createUser = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      constitution: null,
      nutritionPlan: null,
      createdAt: new Date().toISOString()
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setCurrentView('dashboard');
    return newUser;
  };

  const updateUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
  };

  const deleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('welcome');
    setShowMobileMenu(false);
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
    setShowMobileMenu(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-purple-200 rounded-full animate-spin"></div>
            <div className="w-20 h-20 border-4 border-purple-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="text-purple-600 font-semibold text-xl mt-6">Loading Wellness Journey...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Modern Navigation Header */}
      {currentUser && (
        <nav className="bg-white/80 backdrop-blur-md shadow-xl border-b border-purple-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">W</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    WellnessFlow
                  </h1>
                  <p className="text-xs text-gray-500 font-medium">Ayurvedic Journey</p>
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-2">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                    currentView === 'dashboard' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setCurrentView('assessment')}
                  className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                    currentView === 'assessment' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  Assessment
                </button>
                <button
                  onClick={() => setCurrentView('nutrition')}
                  className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                    currentView === 'nutrition' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  Nutrition
                </button>
              </div>

              {/* User Menu */}
              <div className="hidden md:flex items-center space-x-4">
                <div className="flex items-center space-x-3 bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-2 rounded-full">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{currentUser.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-all duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-semibold">Logout</span>
                </button>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setShowMobileMenu(!showMobileMenu)}
                  className="p-3 rounded-2xl text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300"
                >
                  {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {showMobileMenu && (
            <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-purple-100">
              <div className="px-4 pt-4 pb-6 space-y-2">
                <button
                  onClick={() => { setCurrentView('dashboard'); setShowMobileMenu(false); }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left transition-all duration-300 ${
                    currentView === 'dashboard' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                      : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  <span className="font-semibold">Dashboard</span>
                </button>
                <button
                  onClick={() => { setCurrentView('assessment'); setShowMobileMenu(false); }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left transition-all duration-300 ${
                    currentView === 'assessment' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                      : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  <span className="font-semibold">Assessment</span>
                </button>
                <button
                  onClick={() => { setCurrentView('nutrition'); setShowMobileMenu(false); }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left transition-all duration-300 ${
                    currentView === 'nutrition' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                      : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  <span className="font-semibold">Nutrition</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left text-gray-600 hover:bg-purple-50 transition-all duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="font-semibold">Logout</span>
                </button>
              </div>
            </div>
          )}
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'welcome' && (
          <WelcomeScreen 
            users={users} 
            onCreateUser={createUser} 
            onLogin={handleLogin}
            onAdminAccess={() => setCurrentView('admin')}
          />
        )}
        {currentView === 'dashboard' && currentUser && (
          <UserDashboard user={currentUser} onNavigate={setCurrentView} onUpdateUser={updateUser} />
        )}
        {currentView === 'assessment' && currentUser && (
          <ConstitutionAssessment 
            user={currentUser} 
            onUpdateUser={updateUser} 
            onNavigate={setCurrentView} 
          />
        )}
        {currentView === 'nutrition' && currentUser && (
          <NutritionGuide 
            user={currentUser} 
            onUpdateUser={updateUser} 
            onNavigate={setCurrentView} 
          />
        )}
        {currentView === 'admin' && (
          <AdminDashboard 
            users={users} 
            onDeleteUser={deleteUser}
            onLoginUser={handleLogin}
            onBack={() => setCurrentView('welcome')}
          />
        )}
      </main>
    </div>
  );
}