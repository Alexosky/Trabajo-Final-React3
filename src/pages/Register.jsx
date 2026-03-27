import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Guardar usuario de forma persistente
    register({ name, email, password });
    alert("Usuario registrado con éxito");
    navigate("/login");
  };

return (
  <div className="login-container">
    <form onSubmit={handleSubmit} className="login-card">
      <h2 style={{ marginBottom: '20px', color: 'var(--accent)' }}>Crear Cuenta</h2>
      
      {/* Campo de Nombre */}
      <div className="input-group">
        <label htmlFor="name">Nombre Completo</label>
        <input 
          id="name"
          type="text" 
          placeholder="Tu nombre" 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
      </div>

      {/* Campo de Correo */}
      <div className="input-group">
        <label htmlFor="email">Correo Electrónico</label>
        <input 
          id="email"
          type="email" 
          placeholder="ejemplo@correo.com" 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
      </div>

      {/* Campo de Contraseña */}
      <div className="input-group">
        <label htmlFor="password">Contraseña</label>
        <input 
          id="password"
          type="password" 
          placeholder="••••••••" 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
      </div>

      <button type="submit" className="ver-btn" style={{ marginTop: '10px', width: '100%' }}>
        Registrar
      </button>
    </form>
  </div>
);
}