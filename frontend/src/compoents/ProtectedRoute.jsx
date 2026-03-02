import { Navigate } from "react-router-dom";

// Este componente recibe children (Dashboard en nuestro caso)
export default function ProtectedRoute({ children }) {

  // Leemos el token guardado
  const token = localStorage.getItem("token");

  // Si no hay token → redirige al login
  if (!token) {
    return <Navigate to="/" />;
  }

  // Si hay token → renderiza el componente protegido
  return children;
}