'use client';

import { useState } from 'react';
import { itemApi } from '../lib/api';

export default function Header() {
  const [healthStatus, setHealthStatus] = useState<'checking' | 'healthy' | 'unhealthy'>('checking');

  const checkHealth = async () => {
    try {
      setHealthStatus('checking');
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`);
      if (response.ok) {
        setHealthStatus('healthy');
        setTimeout(() => setHealthStatus('healthy'), 3000);
      } else {
        setHealthStatus('unhealthy');
      }
    } catch {
      setHealthStatus('unhealthy');
    }
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-gray-900">
              CRUD Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Next.js + TypeScript + Express + MongoDB
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={checkHealth}
              className="px-4 py-2 rounded-lg flex items-center space-x-2 text-sm"
              title="Check backend status"
            >
              <div className={`w-3 h-3 rounded-full ${
                healthStatus === 'healthy' ? 'bg-green-500' :
                healthStatus === 'unhealthy' ? 'bg-red-500' :
                'bg-yellow-500 animate-pulse'
              }`} />
              <span className="hidden md:inline text-gray-700">
                {healthStatus === 'checking' ? 'Checking...' :
                 healthStatus === 'healthy' ? 'Backend Healthy' :
                 'Backend Unavailable'}
              </span>
            </button>
            
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Frontend</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Backend</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>MongoDB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}