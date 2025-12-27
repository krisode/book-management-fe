import React, { useState } from 'react';
import { Plus, Search, X, ArrowUpDown, Filter } from 'lucide-react';
import BookCard from '../components/books/BookCard';
import BookForm from '../components/books/BookForm';
import DeleteModal from '../components/modal/DeleteModal'; // 1. IMPORT ADDED

const ShopView = ({
  showAddForm,
  setShowAddForm,
  formData,
  setFormData,
  editingBook,
  onSubmitForm,
  onCancelForm,
  searchTerm,
  setSearchTerm,
  filterGenre,
  setFilterGenre,
  genres,
  filteredBooks,
  onEditBook,
  onDeleteBook, // This is the "real" delete function from App.jsx
  onToggleFavorite,
  sortOption,
  setSortOption
}) => {
  
  // State to track which book we might want to delete
  const [bookToDelete, setBookToDelete] = useState(null);

  // HANDLER: User clicks "Delete" on a card -> We open the modal
  const handleDeleteClick = (book) => {
    setBookToDelete(book);
  };

  // HANDLER: User clicks "Yes, Delete" in the modal -> We actually delete
  const confirmDelete = () => {
    if (bookToDelete) {
      onDeleteBook(bookToDelete); // Call the real delete function
      setBookToDelete(null); // Close modal
    }
  };

  return (
    <>
      {/* --- HEADER SECTION --- */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Discover Your Next Read</h2>
          <p className="text-gray-500 text-sm mt-1">
            Showing {filteredBooks.length} result{filteredBooks.length !== 1 && 's'}
          </p>
        </div>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition shadow-lg w-full md:w-auto justify-center"
        >
          {showAddForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showAddForm ? 'Cancel' : 'Add Book'}
        </button>
      </div>

      {/* --- SEARCH & FILTER BAR --- */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          
          {/* Search Input */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="relative">
            <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
            <select
              value={sortOption}
              onChange={(e) => setSortOption && setSortOption(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg appearance-none bg-white hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer min-w-[180px]"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="title">Alphabetical (A-Z)</option>
            </select>
          </div>

          {/* 3. Genre Filter (Now With Icon too!) */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
            <select
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg appearance-none bg-white hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer min-w-[180px]"
            >
              <option value="all">All Genres</option>
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* --- BOOKS GRID --- */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10 pb-20">
          {filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={onEditBook}
              // 2. CHANGE: Don't delete immediately. Open the modal instead.
              onDelete={() => handleDeleteClick(book)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-600">No books found</h3>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}

      {/* --- MODALS SECTION --- */}
      
      {/* 3. The Book Form (Popup) */}
      {showAddForm && (
        <BookForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={onSubmitForm}
          onCancel={onCancelForm}
          editingBook={editingBook}
        />
      )}

      {/* 4. The Delete Confirmation (Popup) */}
      <DeleteModal
        isOpen={!!bookToDelete} 
        onClose={() => setBookToDelete(null)}
        onConfirm={confirmDelete}
        bookTitle={bookToDelete?.title}
      />
    </>
  );
};

export default ShopView;