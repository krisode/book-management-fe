import React, { useState, useEffect } from 'react';
import { Edit2, Trash2, BookOpen, Calendar, Star, Heart, MoreVertical } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

const BookCard = ({ book, onEdit, onDelete, onToggleFavorite }) => {

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full relative">

      {/* 1. COVER IMAGE SECTION */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Status Badge (Top Left) */}
        {book.favorite && (
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md flex items-center gap-1 bg-rose-500/90 text-white z-10">
            <Heart className="w-3 h-3 fill-white" />
            FAVORITE
          </div>
        )}

        {/* Edit/Delete Overlay (Shows when menu is active) */}
        <div className="absolute inset-0 bg-black/40 z-10 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          
          {/* Edit Button */}
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onEdit(book); 
            }}
            className="p-4 rounded-full bg-white text-gray-700 hover:bg-gray-100 transition shadow-lg hover:scale-110 translate-y-4 group-hover:translate-y-0 duration-300"
            title="Edit Book"
          >
            <Edit2 className="w-6 h-6" />
          </button>

          {/* Delete Button */}
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onDelete(book.id); 
            }}
            className="p-4 rounded-full bg-red-500 text-white hover:bg-red-600 transition shadow-lg hover:scale-110 translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
            title="Delete Book"
          >
            <Trash2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* 2. CONTENT SECTION */}
      <div className="p-5 flex flex-col flex-grow">

        {/* Genre & Rating Row */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
            {book.genre || 'Uncategorized'}
          </span>
          {book.rating > 0 && (
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">{book.rating}</span>
            </div>
          )}
        </div>

        {/* Title & Author */}
        <h3 className="font-bold text-xl text-gray-900 leading-snug mb-1 line-clamp-2" title={book.title}>
          {book.title}
        </h3>
        <p className="text-gray-500 text-sm mb-4">{book.author}</p>

        {/* Metadata Row (Pages & Year) */}
        <div className="flex items-center gap-4 mb-6 text-gray-400 text-xs font-medium border-t border-b border-gray-100 py-3">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>{book.pages ? `${book.pages} pages` : 'N/A'}</span>
          </div>
          <div className="w-px h-3 bg-gray-300"></div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{book.year || 'Unknown'}</span>
          </div>
        </div>

        {/* Bottom Actions: Price & Heart Button */}
        <div className="mt-auto pt-1 flex items-center justify-between gap-3">
          
          {/* Price Section */}
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Price</span>
            <span className="text-lg font-bold text-gray-900 leading-none">
              {formatCurrency(book.price)}
            </span>
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation(); 
              onToggleFavorite(book);
            }}
            className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center border ${book.favorite
                ? 'bg-rose-50 border-rose-100 text-rose-500' // Active Style
                : 'bg-white border-gray-200 text-gray-400 hover:border-rose-200 hover:text-rose-500' // Inactive Style
              }`}
            title={book.favorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart
              className={`w-5 h-5 transition-transform duration-300 ${book.favorite
                  ? 'fill-rose-500 scale-110' // Filled Icon
                  : 'scale-100'               // Outline Icon
                }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;