import { createContext, useEffect, useState, useContext } from "react";
import { AuthContext } from "./AuthContext"; // Importamos el AuthContext

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { user } = useContext(AuthContext); // Obtenemos el usuario actual
  
  // Definimos la llave dinámica: si hay usuario es "favs_usuario@mail.com", si no, algo genérico
  const storageKey = user ? `favorites_${user.email}` : "favorites_guest";

  const [favorites, setFavorites] = useState(() => {
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : [];
  });

  // Efecto 1: Si el usuario cambia (hace login/logout), recargamos sus favoritos
  useEffect(() => {
    const data = localStorage.getItem(storageKey);
    setFavorites(data ? JSON.parse(data) : []);
  }, [user, storageKey]);

  // Efecto 2: Guardar en el storage cuando cambien los favoritos
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
  }, [favorites, storageKey]);

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const isFav = prev.find((m) => m.id === movie.id);
      if (isFav) {
        return prev.filter((m) => m.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  };

  // Función para limpiar el estado al cerrar sesión (opcional)
  const removeFavorite = (id) => {
    setFavorites(prev => prev.filter(m => m.id !== id));
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}