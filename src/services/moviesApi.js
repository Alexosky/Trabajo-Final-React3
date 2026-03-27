const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// 🔥 Obtener películas populares
export async function getPopularMovies() {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES`
    );

    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error en getPopularMovies:", error);
    return [];
  }
}

// 🔎 Buscar películas
export async function searchMovies(query) {
  try {
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=es-ES`
    );

    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error en searchMovies:", error);
    return [];
  }
}

// 🎬 Obtener detalle de película
export async function getMovieById(id) {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=es-ES`
    );

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error en getMovieById:", error);
    return null;
  }
}