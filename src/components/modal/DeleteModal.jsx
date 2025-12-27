import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

const DeleteModal = ({ isOpen, onClose, onConfirm, bookTitle }) => {
  if (!isOpen) return null;

  return (
    // 1. BACKDROP
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* 2. MODAL CONTENT */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden transform transition-all animate-in zoom-in-95 duration-200">
        
        {/* Header with Icon */}
        <div className="bg-red-50 px-6 py-6 flex flex-col items-center justify-center text-center border-b border-red-100">
          <div className="bg-red-100 p-3 rounded-full mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Delete this book?</h3>
          <p className="text-sm text-gray-500 mt-1 max-w-[80%]">
            Are you sure you want to delete <span className="font-bold text-gray-800">"{bookTitle}"</span>? This action cannot be undone.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="p-6 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 shadow-lg shadow-red-200 transition"
          >
            Yes, Delete It
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;