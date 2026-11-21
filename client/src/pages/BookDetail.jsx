
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/books/${id}`);
        setBook(response.data);
      } catch (err) {
        console.error("Error fetching book:", err);
        setError("Unable to load book details.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <main className="book-detail">
      <Link to="/">← Back to Catalogue</Link>

      <h1>{book.title}</h1>

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>ISBN:</strong> {book.isbn || "Not available"}</p>
      <p>
        <strong>Genre:</strong>{" "}
        {book.genre?.name || "Uncategorized"}
      </p>
      <p><strong>Total Copies:</strong> {book.totalCopies}</p>
      <p><strong>Available Copies:</strong> {book.availableCopies}</p>
      <p>
        <strong>Created:</strong>{" "}
        {new Date(book.createdAt).toLocaleDateString()}
      </p>
    </main>
  );
}

export default BookDetail;

