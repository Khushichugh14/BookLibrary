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
