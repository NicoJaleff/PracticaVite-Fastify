import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {

  // Estado local para inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Hook para navegar entre rutas
  const navigate = useNavigate();

  // Función que se ejecuta al hacer login
  const handleLogin = async () => {
    try {
      // Llamamos al backend
      const res = await api.post("/auth/login", { email, password });

      // Guardamos token en localStorage
      localStorage.setItem("token", res.data.token);

      // Redirigimos al dashboard
      navigate("/dashboard");

    } catch (err) {
        console.error(err); // ahora sí lo usamos
        alert("Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      {/* Input email */}
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Input password */}
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* Botón login */}
      <button onClick={handleLogin}>
        Login
      </button>

      {/* Link manual a register */}
      <p onClick={() => navigate("/register")}>
        Go to Register
      </p>
    </div>
  );
}