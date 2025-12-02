import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import { useBookStore } from "../store/bookStore";

const UpdateBook = () => {
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [author, setAuthor] = useState("");
  const [link, setLink] = useState("");
  const [review, setReview] = useState("");

  const { isLoading, error, fetchBook, updateBook } = useBookStore();
  const navigate = useNavigate();
  const params = useParams();

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setImage(reader.result);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author || !link) {
      toast.error("Please fill in required information.");
      return;
    }

    const { message, book: updatedBook } = await updateBook(
      params.id,
      image,
      title,
      subtitle,
      author,
      link,
      review
    );

    toast.success(message);

    // Prefer updatedBook?._id if your API returns it, otherwise params.id
    const idToNavigate = updatedBook?._id || params.id;
    navigate(`/book/${idToNavigate}`);
  };

  useEffect(() => {
    const loadBook = async () => {
      try {
        // Make sure fetchBook returns the book data
        const data = await fetchBook(params.id);

        if (!data) return;

        setImage(data.image ?? null);
        setTitle(data.title ?? "");
        setSubtitle(data.subtitle ?? "");
        setAuthor(data.author ?? "");
        setLink(data.link ?? "");
        setReview(data.review ?? "");
      } catch (err) {
        console.error(err);
        toast.error("Failed to load book details.");
      }
    };

    if (params.id) {
      loadBook();
    }
  }, [fetchBook, params.id]);

  return (
    <div className="min-h-screen text-[#252422] bg-[#f5f5f5] px-4 md:px-12 pb-16">
      <h2 className="text-center font-semibold pt-8 text-xl md:text-2xl w-full max-w-xl mx-auto">
        Update Book
      </h2>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl mx-auto flex flex-col justify-center items-center space-y-4 mt-5 md:mt-10"
      >
        <div className="flex flex-col w-full">
          <label className="md:text-lg">Change Book Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="md:text-lg">Title*:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter the book title"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="md:text-lg">Subtitle (optional):</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Enter the book subtitle"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="md:text-lg">Author*:</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author's name"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="md:text-lg">Link*:</label>
          <input
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Link to where users can find the book"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-white border border-gray-500"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="md:text-lg">Personal Review (optional):</label>
          <textarea
            rows={4}
            value={review}
            placeholder="Your personal review"
            onChange={(e) => setReview(e.target.value)}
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
