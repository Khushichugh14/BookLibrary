import { useBookStore } from "../store/bookStore";
import { useEffect } from "react";

const Stats = () => {
  const { fetchBooks, stats } = useBookStore();

  useEffect(() => {
    fetchBooks();
  }, []);

  const { total, byStatus, byGenre } = stats();

  return (
    <>
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8 mt-10 border border-gray-200">
  <h2 className="text-3xl font-semibold flex items-center gap-2 mb-6 text-gray-800">
    📚 <span>Book Stats</span>
  </h2>

  {/* Total Books */}
  <div className="mb-6">
    <p className="text-lg font-medium text-gray-700">
      Total Books: <span className="font-bold text-indigo-600">{total}</span>
    </p>
  </div>

  <hr className="my-4" />

  {/* Status Section */}
  <div className="mb-6">
    <h3 className="text-xl font-semibold text-gray-800 mb-3">By Status</h3>
    <div className="ml-4 space-y-1 text-gray-700">
      <p>📖 Reading: <span className="font-semibold">{byStatus.Reading}</span></p>
      <p>✅ Completed: <span className="font-semibold">{byStatus.Completed}</span></p>
      <p>📝 Wishlist: <span className="font-semibold">{byStatus.Wishlist}</span></p>
    </div>
  </div>

  <hr className="my-4" />

  {/* Genre Section */}
  <div>
    <h3 className="text-xl font-semibold text-gray-800 mb-3">By Genre</h3>
    <div className="ml-4 space-y-1 text-gray-700">
      <ul className="ml-4">
          {Object.entries(byGenre).map(([genre, count]) => (
            <li key={genre}>{genre}: {count}</li>
          ))}
        </ul>
    </div>
  </div>
</div>
    </>
  );
};

export default Stats;
