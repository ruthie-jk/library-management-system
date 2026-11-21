
import { useEffect, useState } from "react";
import api from "../api";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";

function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [sortBy, setSortBy] = useState("title-asc");
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState("");

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await api.get("/genres");
        setGenres(response.data);
      } catch (error) {
        console.error("Error fetching genres:", error);
        setGenreError("Unable to load genres.");
      }
    };

    fetchGenres();
  }, []);

  return (
    <main className="home-page">
      <header className="page-header">
        <h1>Library Management System</h1>
        <p>Explore our collection of books.</p>
      </header>

      <section className="catalogue-controls">
        <SearchBar onSearch={setSearch} />

        <select
          value={genreId}
          onChange={(event) => setGenreId(event.target.value)}
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          aria-label="Sort books"
        >
          <option value="title-asc">Title: A–Z</option>
          <option value="title-desc">Title: Z–A</option>
          <option value="author-asc">Author: A–Z</option>
          <option value="author-desc">Author: Z–A</option>
        </select>

        {genreError && <p>{genreError}</p>}
      </section>

      <section className="catalogue">
        <h2>Our Books</h2>
        <BookGrid
          search={search}
          genreId={genreId}
          sortBy={sortBy}
        />
      </section>
    </main>
  );
}

export default HomePage;
