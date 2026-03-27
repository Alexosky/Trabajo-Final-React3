import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Search from "../pages/Search";
import MovieDetail from "../pages/MovieDetail";
import Favorites from "../pages/Favorites";
import Navbar from "../components/Navbar";
import Login from "../pages/Login";
import Register from "../pages/Register"; // Asegúrate de crear este archivo
import PrivateRoute from "./PrivateRoute";

// Importar todos los providers
import { MovieProvider } from "../context/MovieContext";
import { AuthProvider } from "../context/AuthContext";
import { FavoritesProvider } from "../context/FavoritesContext";

export default function AppRouter() {
  return (
    <AuthProvider>
      <MovieProvider>
        <FavoritesProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Rutas protegidas */}
              <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
              <Route path="/search" element={<PrivateRoute><Search /></PrivateRoute>} />
              <Route path="/movie/:id" element={<PrivateRoute><MovieDetail /></PrivateRoute>} />
              <Route path="/favorites" element={<PrivateRoute><Favorites /></PrivateRoute>} />
            </Routes>
          </BrowserRouter>
        </FavoritesProvider>
      </MovieProvider>
    </AuthProvider>
  );
}