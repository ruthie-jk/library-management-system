
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-card-content">
        <h3>{book.title}</h3>

        <p className="book-author">
          By {book.author}
        </p>

        <p className="book-genre">
          Genre: {book.genre?.name || "Uncategorized"}
        </p>

        <p className="book-availability">
          Available copies: {book.availableCopies}
        </p>

        <Link to={`/books/${book.id}`} className="view-details">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
