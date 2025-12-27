// import React, { useState, useMemo } from 'react';
// import { useBooks } from './hooks/useBooks';
// import Header from './components/layout/Header';
// import ShopView from './pages/ShopView';
// import DashboardView from './pages/DashboardView';

// export default function BookManager() {
//   const { books, loading, addBook, updateBook, deleteBook, toggleFavorite } = useBooks();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterGenre, setFilterGenre] = useState('all');
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [editingBook, setEditingBook] = useState(null);
//   const [viewMode, setViewMode] = useState('shop');

//   const [formData, setFormData] = useState({
//     title: '', author: '', genre: '', pages: '', year: '', read: false, rating: '', coverUrl: '', price: '', purchaseDate: ''
//   });

//   const resetForm = () => {
//     setFormData({ title: '', author: '', genre: '', pages: '', year: '', read: false, rating: '', coverUrl: '', price: '', purchaseDate: '' });
//     setShowAddForm(false);
//     setEditingBook(null);
//   };

//   const handleSubmitForm = (data) => {
//     if (editingBook) {
//       updateBook(editingBook.id, data);
//     } else {
//       addBook(data);
//     }
//     resetForm();
//   };

//   const handleCancelForm = () => {
//     resetForm();
//   };

//   const handleEditBook = (book) => {
//     setEditingBook(book);
//     setFormData({
//       title: book.title,
//       author: book.author,
//       genre: book.genre || '',
//       pages: book.pages || '',
//       year: book.year || '',
//       read: book.read,
//       rating: book.rating || '',
//       coverUrl: book.coverUrl || '',
//       price: book.price || '',
//       purchaseDate: book.purchaseDate || ''
//     });
//     setShowAddForm(true);
//   };

//   const handleDeleteBook = (id) => {
//     if (window.confirm('Are you sure?')) {
//       deleteBook(id);
//     }
//   };

//   const genres = useMemo(() => [...new Set(books.map(b => b.genre).filter(Boolean))], [books]);

//   const filteredBooks = useMemo(() => {
//     return books.filter(book => {
//       const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                             book.author.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesGenre = filterGenre === 'all' || book.genre === filterGenre;
//       return matchesSearch && matchesGenre;
//     });
//   }, [books, searchTerm, filterGenre]);

//   const totalBooks = books.length;
//   const totalSpent = books.reduce((sum, b) => sum + (b.price || 0), 0);
//   const averagePrice = totalBooks > 0 ? totalSpent / totalBooks : 0;

//   const monthlyData = useMemo(() => {
//     const data = {};
//     books.forEach(book => {
//       if (book.purchaseDate) {
//         const month = book.purchaseDate.substring(0, 7);
//         if (!data[month]) {
//           data[month] = { month, spent: 0, count: 0 };
//         }
//         data[month].spent += book.price || 0;
//         data[month].count += 1;
//       }
//     });
//     return data;
//   }, [books]);

//   const chartData = useMemo(() => {
//     return Object.values(monthlyData)
//       .sort((a, b) => a.month.localeCompare(b.month))
//       .map(d => ({
//         month: new Date(d.month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
//         spent: parseFloat(d.spent.toFixed(0)),
//         count: d.count
//       }));
//   }, [monthlyData]);

//   const currentMonthCount = chartData[chartData.length - 1]?.count || 0;

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-xl text-gray-600">Loading...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header viewMode={viewMode} setViewMode={setViewMode} />

//       <div className="max-w-7xl mx-auto px-6 py-6">
//         {viewMode === 'shop' ? (
//           <ShopView
//             showAddForm={showAddForm}
//             setShowAddForm={setShowAddForm}
//             formData={formData}
//             setFormData={setFormData}
//             editingBook={editingBook}
//             onSubmitForm={handleSubmitForm}
//             onCancelForm={handleCancelForm}
//             searchTerm={searchTerm}
//             setSearchTerm={setSearchTerm}
//             filterGenre={filterGenre}
//             setFilterGenre={setFilterGenre}
//             genres={genres}
//             filteredBooks={filteredBooks}
//             onEditBook={handleEditBook}
//             onDeleteBook={handleDeleteBook}
//             onToggleRead={toggleFavorite}
//           />
//         ) : (
//           <DashboardView
//             totalBooks={totalBooks}
//             totalSpent={totalSpent}
//             averagePrice={averagePrice}
//             currentMonthCount={currentMonthCount}
//             chartData={chartData}
//             books={books}
//           />
//         )}
//       </div>
//     </div>
//   );
// }