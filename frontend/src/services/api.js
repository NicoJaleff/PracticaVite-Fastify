// Importamos axios
import axios from "axios";

// Creamos una instancia personalizada
// Esto evita usar axios directo en todos lados
const api = axios.create({
  baseURL: "http://localhost:3000" // Nuestro backend
});

// Interceptor:
// Antes de que cualquier request salga,
// agregamos automáticamente el token si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  // Si hay token, lo agregamos al header Authorization
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Exportamos la instancia
export default api;