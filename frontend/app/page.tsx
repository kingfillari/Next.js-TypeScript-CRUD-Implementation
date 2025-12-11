'use client';

import { useState } from 'react';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import StatsDashboard from './components/StatsDashboard';

export default function HomePage() {
  const [showForm, setShowForm] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSuccess = () => {
    setShowForm(false);
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="space-y-8">
      {/* Stats Dashboard */}
      <StatsDashboard refreshTrigger={refreshTrigger} />

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Items Management</h2>
            <p className="text-gray-600 mt-1">
              Create, read, update, and delete items in your inventory
            </p>
          </div>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {showForm ? 'Hide Form' : 'Add New Item'}
          </button>
        </div>

        {/* Create Form */}
        {showForm && (
          <div className="mb-10">
            <ItemForm onSuccess={handleSuccess} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {/* Items List */}
        <div>
          <ItemList refreshTrigger={refreshTrigger} />
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">About This Application</h3>
        <p className="text-gray-600 mb-4">
          This is a full-stack CRUD application demonstrating modern web development with:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-blue-600 font-bold text-lg">Next.js 14</div>
            <div className="text-sm text-gray-600">Frontend Framework</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-green-600 font-bold text-lg">Express.js</div>
            <div className="text-sm text-gray-600">Backend API</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-purple-600 font-bold text-lg">MongoDB</div>
            <div className="text-sm text-gray-600">Database</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-red-600 font-bold text-lg">TypeScript</div>
            <div className="text-sm text-gray-600">Type Safety</div>
          </div>
        </div>
      </div>
    </div>
  );
}