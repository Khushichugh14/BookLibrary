import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import { useBookStore } from "../store/bookStore";

const UpdateBook = () => {
  const [form, setForm] = useState({
    image: "",
    title: "",
    subtitle: "",
    author: "",
    genre: "",
    publishedYear: "",
    status: "Reading",
    link: "",
    review: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  const { isLoading, error, fetchBook, updateBook } = useBookStore();

  // Load book once and initialize form in ONE setState
  useEffect(() => {
    if (!id) return;

    const loadBook = async () => {
      try {
        const book = await fetchBook(id); // uses updated fetchBook that returns book

        if (!book) {
          toast.error("Book not found");
          return;
        }

        setForm({
          image: book.image || "",
          title: book.title || "",
          subtitle: book.subtitle || "",
          author: book.author || "",
          genre: book.genre || "",
          publishedYear: book.publishedYear || "",
          status: book.status || "Reading",
          link: book.link || "",
          review: book.review || "",
        });
      } catch (err) {
        console.error("Error fetching book:", err);
        toast.error(
          err?.response?.data?.message || "Error fetching book details"
        );
      }
    };

    loadBook();
  }, [id, fetchBook]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = function () {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { image, title, subtitle, author, genre, publishedYear, status, link, review } = form;

    if (!title || !author || !genre || !publishedYear || !link) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const result = await updateBook(
        id,
        image,
        title,
        subtitle,
        author,
        genre,
        Number(publishedYear),
        status,
        link,
        review
      );

      const message = result?.message;
      toast.success(message || "Book updated successfully");
      navigate("/");
    } catch (err) {
      console.error(
        "UPDATE BOOK ERROR (UpdateBook.jsx):",
        err?.response?.data || err
      );
      toast.error(err?.response?.data?.message || "Failed to update book");
    }
  };

  const { image, title, subtitle, author, genre, publishedYear, status, link, review } = form;

  return (
    <div className="min-h-screen text-[#252422] bg-[#f5f5f5] px-4 md:px-12 pb-16">
      <h2 className="text-center font-semibold pt-8 text-xl md:text-2xl w-full max-w-xl mx-auto">
        Update Book
      </h2>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl mx-auto flex flex-col justify-center items-center space-y-4 mt-5 md:mt-10"
      >
        {/* Current Image Preview (if URL) */}
        {image && typeof image === "string" && image.startsWith("http") && (
          <div className="w-full flex flex-col items-center">
            <p className="md:text-lg mb-2">Current Image:</p>
            <img
              src={image}
              alt={title}
              className="w-40 h-56 object-cover rounded-lg border border-gray-300"
            />
          </div>
        )}

        {/* Image */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Change Book Image (optional):</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
          <span className="text-xs text-gray-500 mt-1">
            Leave empty to keep existing image.
          </span>
        </div>

        {/* Title */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Title*:</label>
          <input
            type="text"
            value={title}
            onChange={handleChange("title")}
            placeholder="Enter the book title"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {/* Subtitle */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Subtitle (optional):</label>
          <input
            type="text"
            value={subtitle}
            onChange={handleChange("subtitle")}
            placeholder="Enter the book subtitle"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {/* Author */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Author*:</label>
          <input
            type="text"
            value={author}
            onChange={handleChange("author")}
            placeholder="Enter author's name"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {/* Genre */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Genre*:</label>
          <input
            type="text"
            value={genre}
            onChange={handleChange("genre")}
            placeholder="e.g., Fantasy, Fiction, Romance"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {/* Published Year */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Published Year*:</label>
          <input
            type="number"
            value={publishedYear}
            onChange={handleChange("publishedYear")}
            placeholder="e.g., 2020"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {/* Status */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Status*:</label>
          <select
            value={status}
            onChange={handleChange("status")}
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          >
            <option value="Reading">Reading</option>
            <option value="Completed">Completed</option>
            <option value="Wishlist">Wishlist</option>
          </select>
        </div>

        {/* Link */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Link*:</label>
          <input
            type="text"
            value={link}
            onChange={handleChange("link")}
            placeholder="Link to where users can find the book"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {/* Review */}
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Personal Review (optional):</label>
          <textarea
            rows={4}
            value={review}
            onChange={handleChange("review")}
            placeholder="Your personal review"
            className="w-full px-3 py-1.5 resize-none md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#403D39] text-[#FFFCF2] py-2 font-medium rounded-lg"
        >
          {isLoading ? "Please wait..." : "Update Book"}
        </button>
      </form>
    </div>
  );
};

export default UpdateBook;
