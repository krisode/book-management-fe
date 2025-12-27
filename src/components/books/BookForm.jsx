import React, { useEffect } from 'react';
import { X, Save, BookOpen, Calendar, DollarSign, Star } from 'lucide-react';

const BookForm = ({ formData, setFormData, onSubmit, onCancel, editingBook }) => {
  
  // Close modal if user presses ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onCancel]);

  return (
    // 1. BACKDROP OVERLAY (Fixed position, full screen, dark background)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      
      {/* 2. MODAL CONTENT (The white box) */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {editingBook ? 'Edit Book Details' : 'Add New Book'}
            </h2>
            <p className="text-sm text-gray-500">
              {editingBook ? `Updating "${editingBook.title}"` : 'Fill in the details below'}
            </p>
          </div>
          <button 
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Title & Author (Full Width) */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Book Title *</label>
              <input 
                type="text" 
                placeholder="e.g. Atomic Habits" 
                value={formData.title} 
                onChange={(e) => setFormData({ ...formData, title: e.target.value })} 
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Author *</label>
              <input 
                type="text" 
                placeholder="e.g. James Clear" 
                value={formData.author} 
                onChange={(e) => setFormData({ ...formData, author: e.target.value })} 
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" 
              />
            </div>
          </div>

          {/* Details Grid */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
            <input 
              type="text" 
              list="genres"
              placeholder="Select or type..." 
              value={formData.genre} 
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })} 
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
            <datalist id="genres">
              <option value="Fiction" />
              <option value="Non-Fiction" />
              <option value="Sci-Fi" />
              <option value="Fantasy" />
              <option value="Biography" />
            </datalist>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><BookOpen className="w-3 h-3"/> Pages</label>
             <input type="number" placeholder="0" value={formData.pages} onChange={(e) => setFormData({ ...formData, pages: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-indigo-500" />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> Year</label>
             <input type="number" placeholder="YYYY" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-indigo-500" />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Star className="w-3 h-3"/> Rating (1-5)</label>
             <input type="number" min="1" max="5" placeholder="-" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-indigo-500" />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><DollarSign className="w-3 h-3"/> Price</label>
             <input type="number" step="1000" placeholder="0.00" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-indigo-500" />
          </div>
          
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Date</label>
             <input type="date" value={formData.purchaseDate} onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-indigo-500" />
          </div>

          {/* Cover URL (Full Width) */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
            <input 
              type="text" 
              placeholder="https://..." 
              value={formData.coverUrl} 
              onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })} 
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono text-gray-500" 
            />
          </div>

          {/* Checkbox */}
          <div className="md:col-span-2 bg-gray-50 p-3 rounded-lg flex items-center gap-3">
             <input 
              type="checkbox" 
              id="favoriteStatus"
              checked={formData.favorite} 
              onChange={(e) => setFormData({ ...formData, favorite: e.target.checked })} 
              className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300" 
            />
            <label htmlFor="favoriteStatus" className="text-sm font-medium text-gray-700 cursor-pointer select-none">
              I love this book
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end gap-3 rounded-b-2xl">
          <button 
            onClick={onCancel}
            className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSubmit(formData)}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            {editingBook ? 'Save Changes' : 'Add Book'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default BookForm;