// Router principal
import { createBrowserRouter } from "react-router-dom";

// Páginas
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./compoents/ProtectedRoute";

// Componente que protege rutas privadas

// Definimos todas las rutas de la app
export const router = createBrowserRouter([
  {
    path: "/",          // Ruta raíz
    element: <Login />  // Página que se renderiza
  },
  {
    path: "/register",
    element: <Register />
  },
  {
    path: "/dashboard",
    element: (
      // Envolvemos Dashboard con protección
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    )
  }
]);