import { useEffect, useState, useMemo } from "react";
import { useBookStore } from "../store/bookStore";
import { Link } from "react-router";

const BookList = () => {
  const { books, fetchBooks } = useBookStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // Unique genres from books
  const genres = useMemo(() => {
    const set = new Set();
    books.forEach((b) => b.genre && set.add(b.genre));
    return ["all", ...Array.from(set)];
  }, [books]);

  // Unique statuses from books
  const statuses = useMemo(() => {
    const set = new Set();
    books.forEach((b) => b.status && set.add(b.status));
    return ["all", ...Array.from(set)];
  }, [books]);

  // Apply search + filters
  const filteredBooks = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return books.filter((book) => {
      const matchSearch =
        term === "" ||
        book.title?.toLowerCase().includes(term) ||
        book.author?.toLowerCase().includes(term);

      const matchGenre =
        selectedGenre === "all" || book.genre === selectedGenre;

      const matchStatus =
        selectedStatus === "all" || book.status === selectedStatus;

      return matchSearch && matchGenre && matchStatus;
    });
  }, [books, searchTerm, selectedGenre, selectedStatus]);

  return (
    <div className="text-[#252422] bg-[#f5f5f5] px-4 md:px-12 pb-20">
      <h1 className="py-6 text-xl md:text-2xl lg:text-3xl w-full mx-auto max-w-6xl">
        Reader&rsquo;s favorites
      </h1>

      {/* Search & Filters */}
      <div className="w-full max-w-6xl mx-auto mb-6 flex flex-wrap gap-3 items-center">
        {/* Search input */}
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 min-w-[200px] border border-[#ccc] rounded-md px-3 py-2 text-sm md:text-base outline-none focus:ring-1 focus:ring-[#252422]"
        />

        {/* Genre filter */}
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="border border-[#ccc] rounded-md px-3 py-2 text-sm md:text-base bg-white"
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g === "all" ? "All genres" : g}
            </option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="border border-[#ccc] rounded-md px-3 py-2 text-sm md:text-base bg-white"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All statuses" : s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap justify-around space-x-2 gap-y-5 lg:gap-y-8 w-full max-w-6xl mx-auto">
        {filteredBooks.length === 0 ? (
          <p className="text-sm md:text-base italic">No books found.</p>
        ) : (
          filteredBooks.map((book, index) => (
            <Link key={index} to={`/book/${book._id}`}>
              <div className="cursor-pointer w-[9rem] md:w-[10.5rem] xl:w-[11rem] shadow-sm hover:shadow-md rounded-b-md">
                <div className="min-w-[9rem] md:min-w-[10.5rem] xl:min-w-[11rem] h-[12rem] md:h-[13.5rem] lg:h-[13rem] xl:h-[15rem] bg-[#252422]">
                  <img
                    src={book.image}
                    alt="book_img"
                    className="min-w-[9rem] md:min-w-[10.5rem] xl:min-w-[11rem] h-[12rem] md:h-[13.5rem] lg:h-[13rem] xl:h-[15rem] object-cover object-center"
                  />
                </div>

                <div className="p-2 flex flex-col">
                  <h2 className="flex-1 mb-2 font-semibold text-base md:text-lg">
                    {book.title}
                  </h2>
                  <p className="text-sm md:text-base">{book.author}</p>
                  {/* Optional: show genre & status below */}
                  {book.genre && (
                    <p className="text-xs text-gray-500 mt-1">
                      Genre: {book.genre}
                    </p>
                  )}
                  {book.status && (
                    <p className="text-xs text-gray-500">
                      Status: {book.status}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default BookList;
