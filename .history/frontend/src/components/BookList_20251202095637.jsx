import { useEffect } from "react";
import { useBookStore } from "../store/bookStore";
import { Link } from "react-router";
import Stats from "../components/Stats";

const BookList = () => {
  const { books, fetchBooks } = useBookStore();

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return (
    <>
      <Stats>
        
      </Stats>
    </>
  );
};

export default BookList;