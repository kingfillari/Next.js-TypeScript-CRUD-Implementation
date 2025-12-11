'use client';

import { useEffect, useState } from 'react';
import { itemApi } from '../lib/api';
import { Item } from '../lib/types';

interface Stats {
  totalItems: number;
  totalValue: number;
  avgPrice: number;
  categories: Record<string, number>;
}

export default function StatsDashboard({ refreshTrigger }: { refreshTrigger: number }) {
  const [stats, setStats] = useState<Stats>({
    totalItems: 0,
    totalValue: 0,
    avgPrice: 0,
    categories: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await itemApi.getAll();
        if (response.data.success) {
          const items = response.data.data as Item[];
          
          const categories: Record<string, number> = {};
          let totalValue = 0;
          
          items.forEach(item => {
            totalValue += item.price;
            categories[item.category] = (categories[item.category] || 0) + 1;
          });

          setStats({
            totalItems: items.length,
            totalValue,
            avgPrice: items.length > 0 ? totalValue / items.length : 0,
            categories
          });
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-xl shadow p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Items */}
      <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
        <div className="flex items-center">
          <div className="p-3 rounded-lg bg-blue-100">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-600">Total Items</h3>
            <p className="text-2xl font-bold text-gray-900">{stats.totalItems}</p>
          </div>
        </div>
      </div>

      {/* Total Value */}
      <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
        <div className="flex items-center">
          <div className="p-3 rounded-lg bg-green-100">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-600">Total Value</h3>
            <p className="text-2xl font-bold text-gray-900">${stats.totalValue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Average Price */}
      <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
        <div className="flex items-center">
          <div className="p-3 rounded-lg bg-purple-100">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-600">Average Price</h3>
            <p className="text-2xl font-bold text-gray-900">${stats.avgPrice.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}