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
      
    </>
  );
};

export default Stats;
