import { useState, useEffect } from 'react';
import { SAMPLE_BOOKS } from '../data/sampleBooks';

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const result = await window.storage.get('books-collection');
      if (result) {
        setBooks(JSON.parse(result.value));
      } else {
        await window.storage.set('books-collection', JSON.stringify(SAMPLE_BOOKS));
        setBooks(SAMPLE_BOOKS);
      }
    } catch {
      setBooks(SAMPLE_BOOKS);
    } finally {
      setLoading(false);
    }
  };

  const saveBooks = async (updatedBooks) => {
    try {
      await window.storage.set('books-collection', JSON.stringify(updatedBooks));
      setBooks(updatedBooks);
    } catch {
      setBooks(updatedBooks);
    }
  };

  const addBook = (bookData) => {
    const newBook = {
      id: Date.now(),
      ...bookData,
      pages: bookData.pages ? parseInt(bookData.pages) : null,
      year: bookData.year ? parseInt(bookData.year) : null,
      rating: bookData.rating ? parseInt(bookData.rating) : null,
      price: bookData.price ? parseFloat(bookData.price) : null,
      purchaseDate: bookData.purchaseDate || new Date().toISOString().split('T')[0],
      coverUrl: bookData.coverUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop'
    };
    saveBooks([...books, newBook]);
  };

  const updateBook = (id, bookData) => {
    const updatedBooks = books.map(book =>
      book.id === id
        ? { ...bookData, id, pages: bookData.pages ? parseInt(bookData.pages) : null, year: bookData.year ? parseInt(bookData.year) : null, rating: bookData.rating ? parseInt(bookData.rating) : null, price: bookData.price ? parseFloat(bookData.price) : null }
        : book
    );
    saveBooks(updatedBooks);
  };

  const deleteBook = (id) => {
    saveBooks(books.filter(book => book.id !== id));
  };

  const toggleFavorite = (id) => {
    saveBooks(books.map(book => book.id === id ? { ...book, favorite: !book.favorite } : book));
  };

  return {
    books,
    loading,
    addBook,
    updateBook,
    deleteBook,
    toggleFavorite
  };
}