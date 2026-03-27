import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { AuthContext } from "../context/AuthContext";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const { movies, activeMovies, loading } = useContext(MovieContext);
  const { user } = useContext(AuthContext);

  const moviesToShow =
    user?.role === "admin" ? movies : activeMovies;

  return (
    <div className="container">
      <h2>
        {user?.role === "admin"
          ? "🎬 Panel de Administración"
          : "🎬 Catálogo"}
      </h2>

      <div className="movies-grid">
        {loading ? (
          <p>Cargando catálogo...</p>
        ) : moviesToShow.length > 0 ? (
          moviesToShow.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        ) : (
          <p>No hay películas disponibles.</p>
        )}
      </div>
    </div>
  );
}