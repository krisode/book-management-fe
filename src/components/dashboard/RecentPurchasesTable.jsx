import React from 'react';
import { formatCurrency } from '../../utils/format';

const RecentPurchasesTable = ({ books }) => {
  const recentBooks = books
    .slice()
    .sort((a, b) => (b.purchaseDate || '').localeCompare(a.purchaseDate || ''))
    .slice(0, 10);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Purchases</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Book</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Author</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Genre</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Price</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Purchase Date</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentBooks.map(book => (
              <tr key={book.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{book.title}</td>
                <td className="py-3 px-4 text-gray-600">{book.author}</td>
                <td className="py-3 px-4">
                  <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-semibold">{book.genre}</span>
                </td>
                <td className="py-3 px-4 font-bold text-purple-600">{formatCurrency(book.price)}</td>
                <td className="py-3 px-4 text-gray-600">{book.purchaseDate}</td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${book.favorite ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {book.favorite ? 'Favorite' : 'Not Favorite'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentPurchasesTable;