import React from 'react';
import { BookOpen, DollarSign, BarChart3, Calendar, Banknote } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

const DashboardStats = ({ totalBooks, totalSpent, averagePrice, currentMonthCount }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg shadow-lg p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <BookOpen className="w-6 h-6 opacity-80" />
        </div>
        <p className="text-indigo-100 text-xs font-medium mb-1">Total Books</p>
        <p className="text-3xl font-bold">{totalBooks}</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <Banknote className="w-6 h-6 opacity-80" />
        </div>
        <p className="text-purple-100 text-xs font-medium mb-1">Total Spent</p>
        <p className="text-3xl font-bold">{formatCurrency(totalSpent)}</p>
      </div>

      <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg shadow-lg p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <BarChart3 className="w-6 h-6 opacity-80" />
        </div>
        <p className="text-pink-100 text-xs font-medium mb-1">Average Price</p>
        <p className="text-3xl font-bold">{formatCurrency(averagePrice)}</p>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-lg p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <Calendar className="w-6 h-6 opacity-80" />
        </div>
        <p className="text-orange-100 text-xs font-medium mb-1">This Month</p>
        <p className="text-3xl font-bold">{currentMonthCount}</p>
      </div>
    </div>
  );
};

export default DashboardStats;