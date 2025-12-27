import React from 'react';
import DashboardStats from '../components/dashboard/DashboardStats';
import Charts from '../components/dashboard/Charts';
import RecentPurchasesTable from '../components/dashboard/RecentPurchasesTable';

const DashboardView = ({ totalBooks, totalSpent, averagePrice, currentMonthCount, chartData, books }) => {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Library Analytics</h2>
        <p className="text-gray-600">Track your reading habits and spending</p>
      </div>

      <DashboardStats
        totalBooks={totalBooks}
        totalSpent={totalSpent}
        averagePrice={averagePrice}
        currentMonthCount={currentMonthCount}
      />

      <Charts chartData={chartData} />

      <RecentPurchasesTable books={books} />
    </>
  );
};

export default DashboardView;