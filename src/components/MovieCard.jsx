import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import { AuthContext } from "../context/AuthContext";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const { user } = useContext(AuthContext);

  const isFav = favorites.some((m) => m.id === movie.id);

  // 🚫 Si está eliminada y no es admin → no permitir acciones
  const isBlocked = movie.isDeleted && user?.role !== "admin";

  const handleFavorite = () => {
    if (isBlocked) return;
    toggleFavorite(movie);
  };

  const handleNavigate = () => {
    if (isBlocked) return;
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div
      className="movie-card"
      style={{
        opacity: movie.isDeleted ? 0.5 : 1,
        pointerEvents: isBlocked ? "none" : "auto",
      }}
    >
      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="card-buttons">
        {/* ❤️ FAVORITO */}
        <button className="fav-btn" onClick={handleFavorite}>
          {isFav ? "❤️" : "🤍"}
        </button>

        {/* 🎬 DETALLE */}
        <button className="ver-btn" onClick={handleNavigate}>
          Ver Detalle
        </button>
      </div>

      {/* 🔒 SOLO ADMIN VE QUE ESTÁ ELIMINADA */}
      {movie.isDeleted && user?.role === "admin" && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "5px" }}>
          Eliminada
        </p>
      )}
    </div>
  );
}