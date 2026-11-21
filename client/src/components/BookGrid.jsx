
import { useEffect, useState } from "react";
import api from "../api";
import BookCard from "./BookCard";

function BookGrid({ search, genreId, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/books", {
          params: {
            search: search || undefined,
            genreId: genreId || undefined,
            limit: 100,
          },
        });

        setBooks(response.data);
      } catch (err) {
        console.error("Error fetching books:", err);
        setError("Unable to load books. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [search, genreId]);

  // Skeleton loading state
  if (loading) {
    return (
      <div className="book-grid" aria-label="Loading books">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="skeleton-card" key={index}>
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-author"></div>
            <div className="skeleton skeleton-text"></div>
            <div className="skeleton skeleton-text short"></div>
            <div className="skeleton skeleton-button"></div>
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return <p role="alert">{error}</p>;
  }

  // Empty state
  if (books.length === 0) {
    return <p>No books found. Try another search or genre.</p>;
  }

  // Sort books
  const sortedBooks = [...books].sort((a, b) => {
    let comparison = 0;

    if (sortBy.startsWith("title")) {
      comparison = a.title.localeCompare(b.title);
    } else if (sortBy.startsWith("author")) {
      comparison = a.author.localeCompare(b.author);
    }

    return sortBy.endsWith("desc") ? -comparison : comparison;
  });

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
