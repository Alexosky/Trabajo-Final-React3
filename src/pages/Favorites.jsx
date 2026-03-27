import { useContext, useState } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites, removeFavorite } = useContext(FavoritesContext);
  const [message, setMessage] = useState("");

  const handleRemove = (id) => {
    removeFavorite(id);
    setMessage("❌ Eliminado de favoritos");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <div className="container">
      <h2>⭐ Mis Favoritos</h2>

      {/* ✅ Mensaje */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <div className="movies-grid">
        {favorites.length > 0 ? (
          favorites.map((movie) => (
            <div key={movie.id}>
              
              {/* ✅ Ir al detalle */}
              <Link to={`/movie/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                />
              </Link>

              <p>{movie.title}</p>

              {/* ✅ Botón eliminar */}
              <button onClick={() => handleRemove(movie.id)}>
                Eliminar
              </button>
            </div>
          ))
        ) : (
          <p>No tienes favoritos aún</p>
        )}
      </div>
    </div>
  );
}