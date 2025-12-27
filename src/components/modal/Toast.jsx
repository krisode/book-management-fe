import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-full bg-white shadow-2xl border border-gray-200 transform transition-all animate-in slide-in-from-top-5 fade-in duration-300 min-w-[320px] max-w-[90vw]">
      
      {/* Icon Section */}
      <div className="shrink-0">
        {type === 'success' ? (
          <div className="bg-green-100 p-2 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
        ) : (
          <div className="bg-red-100 p-2 rounded-full">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
        )}
      </div>

      {/* Message Section */}
      <p className="font-semibold text-gray-800 text-sm flex-grow">
        {message}
      </p>

      {/* Close Button */}
      <button 
        onClick={onClose} 
        className="shrink-0 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;