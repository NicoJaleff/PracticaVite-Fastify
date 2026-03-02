import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {

  // Estado local controlado (inputs controlados)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Hook para navegación programática
  const navigate = useNavigate();

  // Función que ejecuta el registro
  const handleRegister = async () => {
    try {
      // Llamada al backend usando nuestra instancia centralizada
      // Nunca usamos fetch directo en componentes profesionales
      await api.post("/auth/register", { email, password });

      // No logueamos automáticamente.
      // Lo mandamos al login para mantener flujo claro.
      navigate("/");

    } catch (err) {
      // Siempre loguear errores en desarrollo
      console.error("Register error:", err);
      alert("Register failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      {/* Input controlado */}
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Password controlado */}
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>

      {/* Navegación simple */}
      <p onClick={() => navigate("/")}>
        Go to Login
      </p>
    </div>
  );
}