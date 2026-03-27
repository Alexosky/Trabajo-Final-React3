import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { FavoritesContext } from "../context/FavoritesContext";
import { AuthContext } from "../context/AuthContext";
import { getMovieById } from "../services/moviesApi";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    movies,
    deleteMovie,
    restoreMovie,
    updateDescription,
  } = useContext(MovieContext);

  const { addFavorite } = useContext(FavoritesContext);
  const { user } = useContext(AuthContext);

  const [movie, setMovie] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [tempDescription, setTempDescription] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const loadMovie = async () => {
      // 🔎 Buscar en contexto
      const found = movies.find((m) => m.id === Number(id));

      if (found) {
        setMovie(found);
        setTempDescription(found.overview);
      } else {
        // 🌐 Buscar en API si no existe
        try {
          const data = await getMovieById(id);

          // 👇 importante: adaptarlo al mismo formato
          const movieFromApi = {
            ...data,
            isDeleted: false,
          };

          setMovie(movieFromApi);
          setTempDescription(movieFromApi.overview);
        } catch (error) {
          console.error(error);
          navigate("/");
        }
      }
    };

    loadMovie();
  }, [id, movies]);

  // ✏️ Guardar descripción
  const handleSaveDescription = () => {
    updateDescription(movie.id, tempDescription);
    setIsEditing(false);
    setMensaje("✅ Descripción actualizada");
    setTimeout(() => setMensaje(""), 2000);
  };

  // 🗑️ Eliminar
  const handleDelete = () => {
    if (window.confirm("¿Seguro que deseas eliminar esta película?")) {
      deleteMovie(movie.id);
      setMensaje("🗑️ Película eliminada");
      setTimeout(() => navigate("/"), 1000);
    }
  };

  // ♻️ Restaurar
  const handleRestore = () => {
    restoreMovie(movie.id);
    setMensaje("♻️ Película restaurada");
    setTimeout(() => setMensaje(""), 2000);
  };

  if (!movie) {
    return (
      <div className="container">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="container movie-detail-page">
      {mensaje && <p className="alert-success">{mensaje}</p>}

      <div className="detail-wrapper">
        <div className="poster-column">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className={`detail-poster ${movie.isDeleted ? "deleted" : ""}`}
          />
        </div>

        <div className="info-column">
          <h2>{movie.title}</h2>

          {movie.isDeleted && (
            <p className="warning-text">
              ⚠️ Esta película no se encuntra disponible. 
            </p>
          )}

          <div className="admin-section">
            <h3>Descripción:</h3>

            {isEditing ? (
              <div className="edit-form-container">
                <textarea
                  className="edit-area"
                  value={tempDescription}
                  onChange={(e) => setTempDescription(e.target.value)}
                />

                <div className="edit-btns-group">
                  <button className="save-btn" onClick={handleSaveDescription}>
                    Guardar
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="movie-overview">{movie.overview}</p>

                {user?.role === "admin" && !movie.isDeleted && (
                  <button
                    className="edit-desc-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="action-buttons-container">
            {user?.role === "admin" && !movie.isDeleted && (
              <button className="delete-btn-admin" onClick={handleDelete}>
                🗑️ Eliminar
              </button>
            )}

            {user?.role === "admin" && movie.isDeleted && (
              <button className="restore-btn-admin" onClick={handleRestore}>
                ♻️ Restaurar
              </button>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}