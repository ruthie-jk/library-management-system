import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useReadingList } from "../context/ReadingListContext";

function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();
  const [submittingId, setSubmittingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleBorrowRequest = async (book) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please log in before requesting a book.");
      setMessage("");
      return;
    }

    setSubmittingId(book.id);
    setMessage("");
    setError("");

    try {
      await api.post(
        "/borrow-requests",
        { bookId: book.id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(`Borrow request submitted for "${book.title}".`);

      dispatch({
        type: "REMOVE_BOOK",
        payload: book.id,
      });
    } catch (err) {
      const responseMessage = err.response?.data?.message;

      setError(
        Array.isArray(responseMessage)
          ? responseMessage.join(", ")
          : responseMessage || "Could not submit borrow request."
      );
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <main className="home-page">
      <section className="catalogue">
        <h2>My Reading List</h2>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {readingList.length === 0 ? (
          <p>Your reading list is empty.</p>
        ) : (
          <div className="book-grid">
            {readingList.map((book) => (
              <article className="book-card" key={book.id}>
                <h3>{book.title}</h3>
                <p className="book-author">
                  By {book.author}
                </p>

                <button
                  className="view-details"
                  onClick={() => handleBorrowRequest(book)}
                  disabled={submittingId !== null}
                >
                  {submittingId === book.id
                    ? "Submitting..."
                    : "Request to Borrow"}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ReadingListPage;