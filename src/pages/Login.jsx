import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, registeredUsers } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const userExists = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );

    let userData;

    // 👑 ADMIN
    if (email === "admin@gmail.com" && password === "123456") {
      userData = {
        email: "admin@gmail.com",
        name: "Admin",
        role: "admin"
      };
    } 
    
    // 👤 USER
    else if (userExists) {
      userData = {
        ...userExists,
        role: "user"
      };
    } 
    else {
      setError("Correo o contraseña incorrectos. ¿Ya te registraste?");
      return;
    }

    login(userData);
    navigate("/", { replace: true });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🔐 Iniciar Sesión</h2>
        
        {error && (
          <p style={{ 
            color: "white", 
            background: "rgba(255,0,0,0.2)", 
            padding: "10px", 
            borderRadius: "5px",
            fontSize: "0.85rem",
            marginBottom: "15px" 
          }}>
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="form">
          <div className="input-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="ver-btn"
            style={{ width: "100%", padding: "12px", marginTop: "10px" }}
          >
            Ingresar
          </button>
        </form>

        <p style={{ marginTop: "20px", fontSize: "0.9rem", color: "var(--text-dim)" }}>
          ¿No tienes cuenta?{" "}
          <Link
            to="/register"
            style={{
              color: "var(--accent)",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}