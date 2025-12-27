import React from 'react';
import { BookOpen, ShoppingCart, BarChart3 } from 'lucide-react';

const Header = ({ viewMode, setViewMode }) => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">BookShelf Manager</h1>
              <p className="text-indigo-100 text-sm">Your Personal Library & Analytics</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('shop')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                viewMode === 'shop' ? 'bg-white text-indigo-600 font-semibold' : 'bg-indigo-700 text-white hover:bg-indigo-800'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />Shop View
            </button>
            <button
              onClick={() => setViewMode('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                viewMode === 'dashboard' ? 'bg-white text-indigo-600 font-semibold' : 'bg-indigo-700 text-white hover:bg-indigo-800'
              }`}
            >
              <BarChart3 className="w-5 h-5" />Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;