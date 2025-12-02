import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5000/api";
axios.defaults.withCredentials = true;

export const useBookStore = create((set,get) => ({
  // initial states
  book: null,
  books: [],
  isLoading: false,
  error: null,
  message: null,

  // functions

  addBook: async (
  image,
  title,
  subtitle,
  author,
  genre,
  publishedYear,
  status,
  link,
  review
) => {
  set({ isLoading: true, error: null, message: null });

  try {
    const response = await axios.post(`${API_URL}/add-book`, {
      image,
      title,
      subtitle,
      author,
      genre,
      publishedYear,
      status,
      link,
      review,
    });

    const { message, book } = response.data;

    set({ book, message, isLoading: false });

    return { message, book };
  } catch (error) {
    console.error("ADD BOOK ERROR (Zustand):", error.response?.data || error);

    set({
      isLoading: false,
      error: error.response?.data?.message || "Error adding book.",
    });

    throw error;
  }
},


  fetchBooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/fetch-books`);

      set({ books: response.data.books, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error fetching books.",
      });
      throw error;
    }
  },
fetchBook: async (id) => {
  set({ isLoading: true, error: null });

  try {
    const response = await axios.get(`${API_URL}/fetch-book/${id}`);
    const book = response.data.book;

    set({ book, isLoading: false });

    // ⬇ return the book so components can use it directly
    return book;
  } catch (error) {
    set({
      isLoading: false,
      error: error.response?.data?.message || "Error fetching book.",
    });
    throw error;
  }
},


  searchBooks: async (searchTerm) => {
    set({ isLoading: true, error: null });

    try {
      const response = await axios.get(`${API_URL}/search?${searchTerm}`);

      set({ books: response.data.books, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error fetching book.",
      });
      throw error;
    }
  },

  updateBook: async (
  id,
  image,
  title,
  subtitle,
  author,
  genre,
  publishedYear,
  status,
  link,
  review
) => {
  set({ isLoading: true, error: null, message: null });

  try {
    const response = await axios.post(`${API_URL}/update-book/${id}`, {
      image,
      title,
      subtitle,
      author,
      genre,
      publishedYear,
      status,
      link,
      review,
    });

    const { message, book } = response.data;

    set({ book, message, isLoading: false });
    return { message, book };
  } catch (error) {
    console.error("UPDATE BOOK ERROR (Zustand):", error.response?.data || error);
    set({
      isLoading: false,
      error: error.response?.data?.message || "Error updating book.",
    });
    throw error;
  }
},


  deleteBook: async (id) => {
    set({ isLoading: true, error: null, message: null });
    try {
      const response = await axios.delete(`${API_URL}/delete-book/${id}`);
      const { message } = response.data;

      set({ message, isLoading: false });
      return { message };
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error deleting book.",
      });
      throw error;
    }
  },
  stats: () => {
  const books = get().books;

  const total = books.length;

  const byStatus = books.reduce(
    (acc, book) => {
      const key = book.status || "Unknown";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    { Reading: 0, Completed: 0, Wishlist: 0 }
  );

  const byGenre = books.reduce((acc, book) => {
    const genre = book.genre || "Unknown";
    acc[genre] = (acc[genre] || 0) + 1;
    return acc;
  }, {});

  return { total, byStatus, byGenre };
},

}));