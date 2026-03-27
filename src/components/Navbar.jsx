import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext); // Usar el contexto directamente

  const handleLogout = () => {
    if (window.confirm("¿Estás seguro de que deseas cerrar sesión?")) {
      logout();
      navigate("/login");
    }
  };

  return (
    <nav className="navbar">
      <h2>🎬 MovieApp Admin</h2>
      {user && (
        <div className="links">
          <Link to="/">Inicio</Link>
          <Link to="/search">Buscar</Link>
          <Link to="/favorites">Favoritos</Link>
          <span style={{color: 'white', marginLeft: '10px'}}>Hola, {user.name}</span>
          <button onClick={handleLogout} className="logout-btn">Salir</button>
        </div>
      )}
    </nav>
  );
}