import { createContext, useState, useEffect } from "react";
import { getPopularMovies } from "../services/moviesApi";

export const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      const savedMovies = localStorage.getItem("my_movies_db");

      if (savedMovies) {
        setMovies(JSON.parse(savedMovies));
      } else {
        const data = await getPopularMovies();

        const moviesWithFlag = data.map((m) => ({
          ...m,
          isDeleted: false,
        }));

        setMovies(moviesWithFlag);
        localStorage.setItem("my_movies_db", JSON.stringify(moviesWithFlag));
      }

      setLoading(false);
    };

    loadMovies();
  }, []);

  // 🗑️ Soft delete
  const deleteMovie = (id) => {
    const updated = movies.map((m) =>
      m.id === id ? { ...m, isDeleted: true } : m
    );
    setMovies(updated);
    localStorage.setItem("my_movies_db", JSON.stringify(updated));
  };

  // ♻️ Restaurar
  const restoreMovie = (id) => {
    const updated = movies.map((m) =>
      m.id === id ? { ...m, isDeleted: false } : m
    );
    setMovies(updated);
    localStorage.setItem("my_movies_db", JSON.stringify(updated));
  };

  // ✏️ Editar
  const updateDescription = (id, newOverview) => {
    const updated = movies.map((m) =>
      m.id === id ? { ...m, overview: newOverview } : m
    );
    setMovies(updated);
    localStorage.setItem("my_movies_db", JSON.stringify(updated));
  };

  const activeMovies = movies.filter((m) => !m.isDeleted);

  return (
    <MovieContext.Provider
      value={{
        movies,
        activeMovies,
        deleteMovie,
        restoreMovie,
        updateDescription,
        loading,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}