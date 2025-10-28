import React, { useState } from 'react';
import { 
  FileText, 
  Utensils, 
  CheckCircle, 
  AlertCircle,
  ArrowRight,
  Plus,
  X,
  Sparkles,
  Heart,
  Zap,
  TrendingUp,
  Calendar,
  Target
} from 'lucide-react';

export default function UserDashboard({ user, onNavigate, onUpdateUser }) {
  const [newFollowUp, setNewFollowUp] = useState('');
  const [showAddFollowUp, setShowAddFollowUp] = useState(false);

  const getCompletionStatus = () => {
    const steps = [
      { key: 'constitution', label: 'Constitution Assessment', completed: !!user.constitution },
      { key: 'nutrition', label: 'Nutrition Plan', completed: !!user.nutritionPlan }
    ];
    
    const completed = steps.filter(step => step.completed).length;
    return { steps, completed, total: steps.length };
  };

  const status = getCompletionStatus();

  const addFollowUp = () => {
    if (newFollowUp.trim()) {
      const followUp = {
        id: Date.now(),
        text: newFollowUp.trim(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      const updatedUser = {
        ...user,
        followUps: [...(user.followUps || []), followUp]
      };
      onUpdateUser(updatedUser);
      setNewFollowUp('');
      setShowAddFollowUp(false);
    }
  };

  const toggleFollowUp = (followUpId) => {
    const updatedUser = {
      ...user,
      followUps: user.followUps.map(f => 
        f.id === followUpId 
          ? { ...f, status: f.status === 'pending' ? 'completed' : 'pending' }
          : f
      )
    };
    onUpdateUser(updatedUser);
  };

  const deleteFollowUp = (followUpId) => {
    const updatedUser = {
      ...user,
      followUps: user.followUps.filter(f => f.id !== followUpId)
    };
    onUpdateUser(updatedUser);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-12 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bold mb-4">Welcome back, {user.name}!</h1>
              <p className="text-xl opacity-90">
                Continue your personalized wellness journey
              </p>
            </div>
            <div className="text-right">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-4xl font-bold">{status.completed}/{status.total}</div>
                <div className="text-lg opacity-90">Steps Completed</div>
                <div className="w-full bg-white/30 rounded-full h-2 mt-3">
                  <div 
                    className="bg-white h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(status.completed / status.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
      </div>

      {/* Progress Overview */}
      <div className="glass rounded-3xl p-8 shadow-2xl">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
          <TrendingUp className="w-8 h-8 text-purple-600 mr-3" />
          Your Progress
        </h3>
        <div className="space-y-6">
          {status.steps.map((step, index) => (
            <div key={step.key} className="flex items-center space-x-6 p-6 bg-gradient-to-r from-white to-purple-50 rounded-2xl border border-purple-100 hover:shadow-lg transition-all duration-300">
              {step.completed ? (
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              ) : (
                <div className="w-12 h-12 bg-gradient-to-r from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
              )}
              <span className={`text-xl font-semibold ${step.completed ? 'text-green-700' : 'text-gray-500'}`}>
                {step.label}
              </span>
              {step.completed && (
                <div className="ml-auto">
                  <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-bold">✓ Completed</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-3xl p-8 shadow-2xl">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 flex items-center">
          <Zap className="w-8 h-8 text-purple-600 mr-3" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button
            onClick={() => onNavigate('assessment')}
            className="group p-8 border-2 border-purple-200 rounded-3xl hover:border-purple-400 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 text-left transform hover:scale-105 hover:shadow-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center group-hover:animate-pulse shadow-lg">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-purple-500 group-hover:translate-x-2 transition-transform" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Constitution Discovery</h3>
            <p className="text-gray-600 mb-6 text-lg">
              Discover your unique Ayurvedic constitution through our comprehensive questionnaire
            </p>
            <div className="flex items-center space-x-3">
              {user.constitution ? (
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-green-600 font-bold">Completed</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-500 font-bold">Pending</span>
                </div>
              )}
            </div>
          </button>

          <button
            onClick={() => onNavigate('nutrition')}
            disabled={!user.constitution}
            className={`group p-8 border-2 rounded-3xl transition-all duration-300 text-left transform hover:scale-105 hover:shadow-xl ${
              user.constitution
                ? 'border-pink-200 hover:border-pink-400 hover:bg-gradient-to-r hover:from-pink-50 hover:to-orange-50'
                : 'border-gray-200 bg-gray-50 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-colors shadow-lg ${
                user.constitution
                  ? 'bg-gradient-to-r from-pink-500 to-orange-500 group-hover:animate-pulse'
                  : 'bg-gray-300'
              }`}>
                <Utensils className={`w-10 h-10 ${user.constitution ? 'text-white' : 'text-gray-500'}`} />
              </div>
              {user.constitution && (
                <ArrowRight className="w-6 h-6 text-pink-500 group-hover:translate-x-2 transition-transform" />
              )}
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${user.constitution ? 'text-gray-900' : 'text-gray-500'}`}>
              Nutrition Guide
            </h3>
            <p className={`text-gray-600 mb-6 text-lg ${user.constitution ? 'text-gray-600' : 'text-gray-400'}`}>
              Get personalized dietary recommendations based on your constitution
            </p>
            <div className="flex items-center space-x-3">
              {user.nutritionPlan ? (
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-green-600 font-bold">Available</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-500 font-bold">
                    {user.constitution ? 'Ready' : 'Complete Assessment First'}
                  </span>
                </div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Personal Follow-ups */}
      <div className="glass rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-bold text-gray-900 flex items-center">
            <Target className="w-8 h-8 text-purple-600 mr-3" />
            Personal Goals
          </h2>
          <button
            onClick={() => setShowAddFollowUp(!showAddFollowUp)}
            className="flex items-center space-x-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Add Goal</span>
          </button>
        </div>

        {/* Add Follow-up Form */}
        {showAddFollowUp && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-8">
            <div className="flex space-x-4">
              <input
                type="text"
                value={newFollowUp}
                onChange={(e) => setNewFollowUp(e.target.value)}
                placeholder="Add a personal wellness goal..."
                className="flex-1 px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-lg"
                onKeyPress={(e) => e.key === 'Enter' && addFollowUp()}
              />
              <button
                onClick={addFollowUp}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-2xl hover:from-purple-700 hover:to-pink-700 font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Add
              </button>
              <button
                onClick={() => { setShowAddFollowUp(false); setNewFollowUp(''); }}
                className="bg-gray-300 text-gray-700 px-6 py-4 rounded-2xl hover:bg-gray-400 font-bold transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Follow-ups List */}
        <div className="space-y-4">
          {(!user.followUps || user.followUps.length === 0) ? (
            <div className="text-center py-16 text-gray-500">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-12 h-12 text-purple-400" />
              </div>
              <p className="text-2xl font-semibold">No goals yet</p>
              <p className="text-lg">Add your first personal wellness goal!</p>
            </div>
          ) : (
            user.followUps.map(followUp => (
              <div
                key={followUp.id}
                className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                  followUp.status === 'completed' 
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                    : 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200'
                }`}
              >
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => toggleFollowUp(followUp.id)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      followUp.status === 'completed'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-500 text-white'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {followUp.status === 'completed' && <CheckCircle className="w-5 h-5" />}
                  </button>
                  <span className={`text-xl font-semibold ${
                    followUp.status === 'completed' 
                      ? 'line-through text-gray-600' 
                      : 'text-gray-900'
                  }`}>
                    {followUp.text}
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-4 py-2 rounded-full font-bold text-sm ${
                    followUp.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {followUp.status === 'completed' ? 'Completed' : 'Pending'}
                  </span>
                  <button
                    onClick={() => deleteFollowUp(followUp.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-all duration-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Next Steps */}
      <div className="glass rounded-3xl p-8 shadow-2xl">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 flex items-center">
          <Heart className="w-8 h-8 text-purple-600 mr-3" />
          Next Steps
        </h2>
        <div className="space-y-6">
          {!user.constitution && (
            <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl">
              <p className="text-xl text-purple-800 font-semibold">
                Complete your constitution discovery to unlock personalized recommendations
              </p>
            </div>
          )}
          {user.constitution && !user.nutritionPlan && (
            <div className="p-6 bg-gradient-to-r from-pink-50 to-orange-50 border-2 border-pink-200 rounded-2xl">
              <p className="text-xl text-pink-800 font-semibold">
                Get your personalized nutrition guide based on your {user.constitution} constitution
              </p>
            </div>
          )}
          {user.constitution && user.nutritionPlan && (
            <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl">
              <p className="text-xl text-green-800 font-semibold">
                🎉 Congratulations! You've completed your wellness setup.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}