import { useState, useContext, useEffect } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/moviesApi";

export default function Search() {
  const { activeMovies } = useContext(MovieContext);

  const [query, setQuery] = useState("");
  const [apiMovies, setApiMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (query.trim() === "") {
        setApiMovies([]);
        return;
      }

      setLoading(true);

      try {
        const data = await searchMovies(query);
        setApiMovies(data);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };

    const delay = setTimeout(fetchData, 500);
    return () => clearTimeout(delay);
  }, [query]);

  const filteredLocal = activeMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  const combinedMovies = [
    ...filteredLocal,
    ...apiMovies.filter(
      (apiMovie) =>
        !filteredLocal.some((local) => local.id === apiMovie.id)
    ),
  ];

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h2>🔎 Buscar Películas</h2>

      <input
        type="text"
        placeholder="Ej: Batman, Avengers..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {query.trim() === "" && (
        <div className="movies-grid">
          {activeMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {query.trim() !== "" && (
        <>
          {loading && <p>Buscando...</p>}

          <div className="movies-grid">
            {combinedMovies.length > 0 ? (
              combinedMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            ) : (
              !loading && <p>No se encontraron resultados</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}