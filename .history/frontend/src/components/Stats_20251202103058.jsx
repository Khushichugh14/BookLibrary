import { useBookStore } from "../store/bookStore";
import { useEffect } from "react";

const Stats = () => {
  const { fetchBooks, stats } = useBookStore();

  useEffect(() => {
    fetchBooks();
  }, []);

  const { total, byStatus, byGenre } = stats();

  return (
    <div className="p-6 bg-white shadow rounded mt-6">
      <h2 className="text-xl font-semibold mb-4">📊 Book Stats</h2>

      <p>Total Books: <b>{total}</b></p>

      <div className="mt-4">
        <h3 className="font-semibold">By Status</h3>
        <ul className="ml-4">
          <li>Reading: {byStatus.Reading}</li>
          <li>Completed: {byStatus.Completed}</li>
          <li>Wishlist: {byStatus.Wishlist}</li>
        </ul>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">By Genre</h3>
        <ul className="ml-4">
          {Object.entries(byGenre).map(([genre, count]) => (
            <li key={genre}>{genre}: {count}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Stats;
