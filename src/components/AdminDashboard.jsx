import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Users, 
  UserCheck, 
  UserX, 
  Calendar, 
  TrendingUp,
  Search,
  Trash2,
  Shield,
  BarChart3,
} from 'lucide-react';

export default function AdminDashboard({ users, onDeleteUser, onLoginUser, onBack }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Filter users based on search and status
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filterStatus === 'completed') {
      matchesFilter = user.constitution && user.nutritionPlan;
    } else if (filterStatus === 'incomplete') {
      matchesFilter = !user.constitution || !user.nutritionPlan;
    } else if (filterStatus === 'assessment') {
      matchesFilter = user.constitution && !user.nutritionPlan;
    }
    
    return matchesSearch && matchesFilter;
  });

  const getCompletionStatus = (user) => {
    const steps = [
      { key: 'constitution', completed: !!user.constitution },
      { key: 'nutrition', completed: !!user.nutritionPlan }
    ];
    const completed = steps.filter(step => step.completed).length;
    return { completed, total: steps.length };
  };

  const getStats = () => {
    const totalUsers = users.length;
    const completedUsers = users.filter(u => u.constitution && u.nutritionPlan).length;
    const assessmentOnly = users.filter(u => u.constitution && !u.nutritionPlan).length;
    const incomplete = users.filter(u => !u.constitution).length;
    
    return { totalUsers, completedUsers, assessmentOnly, incomplete };
  };

  const stats = getStats();

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      onDeleteUser(userId);
    }
  };

  // const handleLoginAsUser = (user) => {
  //   if (window.confirm(`Login as ${user.name}?`)) {
  //     onLoginUser(user);
  //   }
  // };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="glass rounded-3xl p-12 shadow-2xl mb-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-6">
            <button
              onClick={onBack}
              className="flex items-center space-x-3 text-gray-600 hover:text-purple-600 transition-all duration-300 text-lg font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Welcome</span>
            </button>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold gradient-text">Admin Dashboard</h1>
                <p className="text-xl text-gray-600">Manage users and monitor platform activity</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-100 text-lg font-semibold">Total Users</p>
                <p className="text-4xl font-bold">{stats.totalUsers}</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8" />
              </div>
            </div>
            <div className="text-sm opacity-90">All registered users</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-green-100 text-lg font-semibold">Completed</p>
                <p className="text-4xl font-bold">{stats.completedUsers}</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <UserCheck className="w-8 h-8" />
              </div>
            </div>
            <div className="text-sm opacity-90">Full journey completed</div>
          </div>
          
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-yellow-100 text-lg font-semibold">Assessment Only</p>
                <p className="text-4xl font-bold">{stats.assessmentOnly}</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-8 h-8" />
              </div>
            </div>
            <div className="text-sm opacity-90">Partial completion</div>
          </div>
          
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-red-100 text-lg font-semibold">Incomplete</p>
                <p className="text-4xl font-bold">{stats.incomplete}</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <UserX className="w-8 h-8" />
              </div>
            </div>
            <div className="text-sm opacity-90">Not started</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="glass rounded-3xl p-8 shadow-2xl mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <label className="block text-xl font-semibold text-gray-700 mb-4">Search Users</label>
            <div className="relative">
              <Search className="w-6 h-6 text-gray-400 absolute left-6 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-14 pr-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-lg"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xl font-semibold text-gray-700 mb-4">Filter by Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-8 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-lg"
            >
              <option value="all">All Users</option>
              <option value="completed">Completed</option>
              <option value="assessment">Assessment Only</option>
              <option value="incomplete">Incomplete</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="glass rounded-3xl shadow-2xl overflow-hidden">
        <div className="px-8 py-6 border-b border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
          <h2 className="text-3xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="w-8 h-8 text-purple-600 mr-3" />
            Users ({filteredUsers.length})
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-purple-50">
              <tr>
                <th className="px-8 py-6 text-left text-xl font-bold text-gray-900">User</th>
                <th className="px-8 py-6 text-left text-xl font-bold text-gray-900">Status</th>
                <th className="px-8 py-6 text-left text-xl font-bold text-gray-900">Progress</th>
                <th className="px-8 py-6 text-left text-xl font-bold text-gray-900">Joined</th>
                <th className="px-8 py-6 text-left text-xl font-bold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100">
              {filteredUsers.map(user => {
                const status = getCompletionStatus(user);
                return (
                  <tr key={user.id} className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <span className="text-white font-bold text-xl">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-xl">{user.name}</div>
                          <div className="text-gray-500">{user.email || 'No email'}</div>
                          {user.age && <div className="text-sm text-gray-400">Age: {user.age}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col space-y-3">
                        {user.constitution ? (
                          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-green-100 to-emerald-100 text-green-800">
                            <UserCheck className="w-4 h-4 mr-2" />
                            {user.constitution}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800">
                            <UserX className="w-4 h-4 mr-2" />
                            No Assessment
                          </span>
                        )}
                        {user.nutritionPlan && (
                          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800">
                            Nutrition Plan
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-4">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-500"
                            style={{ width: `${(status.completed / status.total) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-lg font-bold text-gray-700">
                          {status.completed}/{status.total}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3 text-gray-600">
                        <Calendar className="w-5 h-5" />
                        <span className="text-lg">{new Date(user.createdAt).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl hover:from-red-700 hover:to-pink-700 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredUsers.length === 0 && (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Users className="w-16 h-16 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-gray-500 mb-4">No users found</p>
            <p className="text-lg text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}